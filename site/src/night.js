// 星河之下 · Christmas Night. Original artwork credited to oexya in the supplied page.
// Its sorted ellipsoids, motion and HDR bloom share the portfolio's renderer.
import * as THREE from 'three/webgpu';
import {
  Fn,
  dot,
  exp,
  fract,
  length,
  max,
  min,
  mix,
  screenUV,
  smoothstep,
  texture,
  uniform,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { fullscreen, pixel } from './materials.js';
import { splats } from './splats.js';

const F = 1900,
  oy = 1950,
  ox = 824;
const span = 2470,
  homeY = 1454;
export const aspect = 0.74;

// One deferred script also works when the static site is opened from file://.
export function loadNight(priority) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.fetchPriority = priority;
    script.src = 'assets/night-data.js';
    script.onload = () => {
      const data = window.duskriverNight;
      delete window.duskriverNight;
      script.remove();
      if (data) resolve(data);
      else reject(Error('Missing star field'));
    };
    script.onerror = () => {
      script.remove();
      reject(Error('Could not load star field'));
    };
    document.head.append(script);
  });
}

async function decode(data) {
  let bytes;
  if (Uint8Array.fromBase64) bytes = Uint8Array.fromBase64(data);
  else {
    const raw = atob(data);
    bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  }
  if (!bytes.length || bytes.length % 16) throw Error('Invalid star field');
  const count = bytes.length / 16;
  const words = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const { sin, cos } = Math;
  const scales = Float32Array.from({ length: 256 }, (_, i) => 2 ** ((i - 48) / 24));

  // A packed atom stores its centre in reference-camera ray coordinates,
  // two tangent scales, orientation, slopes, radial thickness and radiance.
  // It expands once into a world centre and the six entries of Σ = M Mᵀ.
  // Image coordinates are a compact position encoding. There is no image texture.
  const pos = new Float32Array(count * 3),
    meta = new Float32Array(count * 2);
  const ca = new Float32Array(count * 3),
    cb = new Float32Array(count * 3);
  const rgba = new Float32Array(count * 4);
  // Spread the one-time unpack across frames so a cold tap can lift off
  // immediately, including on devices that never send a hover event.
  for (let i = 0; i < count; i++) {
    if (i % 32768 === 0) await new Promise(requestAnimationFrame);
    const k = i * 16,
      j = i * 3,
      b = k + 12;
    const u = words.getUint16(k, true) / 16 - 1200 + 0.5 - ox;
    const v = oy - (words.getUint16(k + 2, true) / 16 - 512 + 0.5);
    const e = words.getUint16(k + 4, true);
    const d = e <= 48000 ? e / 32000 : 1.5 + (e - 48000) / 913;
    pos[j] = u * d;
    pos[j + 1] = v * d;
    pos[j + 2] = F * (1 - d);
    const sx = scales[bytes[k + 6]] * d,
      sy = scales[bytes[k + 7]] * d,
      sz = scales[bytes[k + 11]] * d;
    const rot = (bytes[k + 8] * Math.PI) / 256,
      c = cos(rot),
      s = sin(rot);
    const a = (bytes[k + 9] - 128) / 27,
      h = (bytes[k + 10] - 128) / 27;
    const z0 = -(a * c + h * s) * sx,
      z1 = -(-a * s + h * c) * sy,
      z2 = -sz;
    const x0 = c * sx - (u / F) * z0,
      x1 = -s * sy - (u / F) * z1,
      x2 = (-u / F) * z2;
    const y0 = -s * sx - (v / F) * z0,
      y1 = -c * sy - (v / F) * z1,
      y2 = (-v / F) * z2;
    ca[j] = x0 * x0 + x1 * x1 + x2 * x2;
    ca[j + 1] = x0 * y0 + x1 * y1 + x2 * y2;
    ca[j + 2] = x0 * z0 + x1 * z1 + x2 * z2;
    cb[j] = y0 * y0 + y1 * y1 + y2 * y2;
    cb[j + 1] = y0 * z0 + y1 * z1 + y2 * z2;
    cb[j + 2] = z0 * z0 + z1 * z1 + z2 * z2;
    const packed = bytes[k + 15],
      code = packed & 15,
      kind = packed >> 4;
    const alpha = code > 7 ? (code - 7) * (0.961 / 8) : 0;
    // Emission and absorption share one premultiplied blend equation.
    const factor = alpha ? alpha / (0.88 * 255) : 2 ** (code - 5) / 255;
    const zero = alpha ? 0 : 128;
    rgba[4 * i] = (bytes[b] - zero) * factor;
    rgba[4 * i + 1] = (bytes[b + 1] - zero) * factor;
    rgba[4 * i + 2] = (bytes[b + 2] - zero) * factor;
    rgba[4 * i + 3] = alpha;
    meta[2 * i] = kind;
    meta[2 * i + 1] = (Math.imul(i, 0x62a9d9ed) >>> 0) / 4294967296;
  }
  return { pos, ca, cb, rgba, meta };
}

// Threshold before downsampling so even one-pixel stars scatter light.
function bloom(source, step, first) {
  return fullscreen(() => {
    function tap(x, y) {
      const c = source.sample(screenUV.add(vec2(x, y).mul(step))).rgb;
      const brightness = max(c.r, max(c.g, c.b));
      const filtered = max(c, 0)
        .mul(smoothstep(0.2, 0.78, brightness))
        .div(max(0, brightness.sub(0.8)).mul(1.52).add(1));
      return mix(c, filtered, first);
    }
    return vec4(tap(-1, -1).add(tap(1, -1)).add(tap(1, 1)).add(tap(-1, 1)).mul(0.25), 1);
  });
}

const noise = Fn(
  ([p]) => {
    const q = fract(p.xyx.mul(vec3(0.1031, 0.11369, 0.13787))).toVar();
    q.addAssign(dot(q, q.yzx.add(19.19)));
    return fract(q.x.add(q.y).mul(q.z));
  },
  { p: 'vec2', return: 'float' }
);

function develop(hdr, levels, resolution, grain) {
  return fullscreen(() => {
    const texel = resolution.reciprocal();
    function soft(i, scale) {
      const source = texture(levels[i].texture);
      const delta = texel.mul(scale);
      const tap = (x, y) => source.sample(screenUV.add(delta.mul(vec2(x, y)))).rgb;
      return tap(1, 1).add(tap(-1, -1)).add(tap(-1, 1)).add(tap(1, -1)).mul(0.25);
    }
    const layer = texture(hdr.texture, screenUV);
    const c = layer.rgb
      .add(
        layer.a
          .oneMinus()
          .mul(vec3(10, 12, 32))
          .div(255)
      )
      .toVar();
    const mist = soft(1, 2.41).mul(0.26).add(soft(3, 8.2).mul(0.32)).add(soft(5, 27.5).mul(0.42));
    const m = max(mist.r, max(mist.g, mist.b));
    const flash = mist.mul(1.32).div(m.mul(3.8).add(1));
    const scatter = mix(
      vec3(0.74, 0.97, 1.35),
      vec3(1.24, 0.77, 0.52),
      smoothstep(-0.03, 0.071, mist.r.sub(mist.b))
    );
    c.addAssign(max(vec3(0), c.mul(1.08).oneMinus()).mul(flash).mul(scatter));
    c.assign(max(vec3(0), c));
    const excess = max(c.sub(0.87), 0);
    c.assign(min(c, 0.87).add(exp(excess.mul(-11)).oneMinus().mul(0.147)));
    const n = noise(pixel)
      .add(noise(pixel.add(117.49)))
      .sub(1);
    const tint = vec3(noise(pixel.add(32.71)), noise(pixel.add(63.21)), noise(pixel.add(7.72))).sub(0.5);
    c.addAssign(n.mul(0.021).add(tint.mul(0.018)).mul(grain));
    c.mulAssign(
      smoothstep(0.6, 1.39, length(screenUV.mul(2).sub(1)))
        .mul(0.16)
        .oneMinus()
    );
    return vec4(c, 1);
  });
}

export async function developNight(renderer, data) {
  const cloud = await decode(data),
    count = cloud.pos.length / 3;
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(45, 1, 1, 60000);
  camera.coordinateSystem = renderer.coordinateSystem;
  const resolution = new THREE.Vector2();
  const uniforms = { viewportPx: uniform(resolution), seconds: uniform(0), aperture: uniform(0) };
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.instanceCount = count;
  for (const [name, key, n] of [
    ['center', 'pos', 3],
    ['covA', 'ca', 3],
    ['covB', 'cb', 3],
    ['radiance', 'rgba', 4],
    ['detail', 'meta', 2],
  ]) {
    geometry.setAttribute(name, new THREE.InstancedBufferAttribute(cloud[key], n));
  }
  const material = splats(uniforms);
  const model = new THREE.Mesh(geometry, material);
  model.frustumCulled = false;
  scene.add(model);
  const hdr = new THREE.RenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    generateMipmaps: false,
  });
  const pass = new THREE.Scene(),
    passthrough = new THREE.OrthographicCamera();
  const levels = Array.from(
    { length: 6 },
    () =>
      new THREE.RenderTarget(1, 1, {
        type: THREE.HalfFloatType,
        depthBuffer: false,
        stencilBuffer: false,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        generateMipmaps: false,
      })
  );
  const blur = new THREE.Scene();
  const source = texture(hdr.texture);
  const stepPx = uniform(new THREE.Vector2()),
    first = uniform(1);
  const filter = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bloom(source, stepPx, first));
  filter.frustumCulled = false;
  blur.add(filter);
  const grain = uniform(1);
  const finish = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    develop(hdr, levels, uniforms.viewportPx, grain)
  );
  finish.frustumCulled = false;
  pass.add(finish);

  const photo = new THREE.RenderTarget(1, 1, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
  });
  function resize(h) {
    if (h === photo.height) return;
    const w = Math.round(h * aspect);
    resolution.set(w, h);
    photo.setSize(w, h);
    hdr.setSize(w, h);
    for (let i = 0; i < levels.length; i++) {
      const step = 2 ** (i + 1);
      levels[i].setSize(Math.max(1, Math.round(w / step)), Math.max(1, Math.round(h / step)));
    }

    grain.value = THREE.MathUtils.clamp(w / 1120, 0.74, 1.19);
  }

  function draw(height, time, lookX, lookY, zoom) {
    resize(height);
    const units = (height / span) * zoom;
    const camX = (lookX * 166 + Math.sin(0.138 * time) * 7.8 + Math.sin(0.258 * time) * 2.15) / zoom;
    const camY = (-lookY * 87 + Math.sin(0.114 * time) * 3.7) / zoom;
    const camZ = F * (1 - 0.138 * (1 - 1 / zoom));
    // Dolly towards the tree for a close-up. Compensate at the snow line,
    // keeping the galaxy free to move independently behind it.
    const px = camX * units,
      py = ((homeY - oy) / zoom - 56 * (1 - 1 / zoom) + camY) * units;
    const focal = camZ * units;
    uniforms.aperture.value = Math.hypot(lookX, lookY);
    const { x: w, y: h } = resolution;
    // Parallel-axis off-centre perspective. Translation and dolly preserve
    // depth ordering, so the stored far-to-near permutation remains exact.
    camera.position.set(camX, camY, camZ);
    camera.aspect = w / h;
    camera.fov = (2 * Math.atan(h / (2 * focal)) * 180) / Math.PI;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = (-2 * px) / w;
    camera.projectionMatrix.elements[9] = (-2 * py) / h;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    uniforms.seconds.value = time;
    renderer.setRenderTarget(hdr);
    renderer.render(scene, camera);
    let src = hdr;
    for (let i = 0; i < levels.length; i++) {
      source.value = src.texture;
      first.value = i === 0 ? 1 : 0;
      const step = i === 0 ? 0.5 : 0.731;
      stepPx.value.set(step / src.width, step / src.height);
      renderer.setRenderTarget(levels[i]);
      renderer.render(blur, passthrough);
      src = levels[i];
    }

    renderer.setRenderTarget(photo);
    renderer.render(pass, passthrough);
    renderer.setRenderTarget(null);
  }

  return { texture: photo.texture, draw };
}
