import * as T from 'three/webgpu';
import {
  Fn,
  If,
  abs,
  attribute,
  cameraPosition,
  cos,
  dot,
  exp,
  floor as cell,
  fract,
  fwidth,
  length,
  max,
  min,
  mix,
  normalize,
  normalWorldGeometry,
  positionWorld,
  pow,
  reflect,
  sin,
  smoothstep,
  texture,
  uniform,
  uv,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { grain, pixel, surface } from './materials.js';

export const light = {
  intensity: uniform(1),
  warmth: uniform(1),
  spill: uniform(0),
  quiet: uniform(0),
  disk: uniform(new T.Vector3(4, 0, 3)),
};
const { intensity, warmth, spill, quiet, disk } = light;

export function plastic(map, part) {
  const art = map && texture(map);
  return surface(() => {
    const p = positionWorld;
    const ink = art ? art.sample(uv()) : attribute('color', 'vec3');
    if (art) ink.a.lessThan(0.25).discard();
    const n = normalWorldGeometry;
    const v = normalize(cameraPosition.sub(p));
    const keyDir = normalize(vec3(-3.7, 6.8, 6.4).sub(p));
    const rim = normalize(vec3(3.8, 5.2, -2.6).sub(p));
    const key = max(0, dot(n, keyDir));
    const edge = max(0, dot(n, rim));
    const fresnel = pow(max(0, dot(n, v)).oneMinus().max(0), 3);
    const fleck = grain(cell(pixel)).sub(0.5);
    const keyColor = mix(vec3(0.95, 0.98, 1), vec3(1, 0.941, 0.855), warmth);
    const rimColor = mix(vec3(0.56, 0.73, 1), vec3(1, 0.85, 0.63), warmth);
    const fill = vec3(0.216, 0.223, 0.226).add(n.y.mul(0.072)).add(n.z.mul(0.079));
    const diffuse = fill
      .add(keyColor.mul(key).mul(smoothstep(0, 3.6, p.y).mul(0.21).add(0.59)))
      .add(rimColor.mul(edge).mul(0.52));
    const side = pow(max(0, dot(n, normalize(vec3(0.65, 0.1, -1)))), 3);
    const specular = (dir, power) => pow(max(0, dot(n, normalize(v.add(dir)))), power);
    const c = ink.rgb.mul(diffuse).toVar();
    c.addAssign(keyColor.mul(key.mul(0.075).add(0.02)).mul(specular(keyDir, 16)));
    c.addAssign(rimColor.mul(specular(rim, 23).mul(0.36).add(side.mul(0.14))));
    c.addAssign(keyColor.mul(0.125).add(rimColor.mul(edge).mul(0.17)).mul(fresnel));
    if (part === 'stand') c.mulAssign(quiet.oneMinus());
    c.mulAssign(mix(0.29, 1, smoothstep(-0.18, 0.32, p.y)));
    c.addAssign(
      vec3(0.6, 0.82, 1)
        .mul(spill)
        .mul(0.21)
        .mul(exp(length(p.sub(vec3(0, 2.32, 1.45))).mul(-2)))
    );
    If(p.z.lessThan(1.3).and(p.y.lessThan(0.5)).and(abs(p.x).lessThan(1.34)), () => {
      c.mulAssign(smoothstep(0.17, 0.465, p.y).mul(0.53).oneMinus());
    });
    if (part === 'disk') {
      c.mulAssign(smoothstep(1.26, 1.57, p.z));
    } else {
      If(p.z.lessThan(1.5).and(p.z.greaterThan(1.43)), () => {
        const delta = p.xy.sub(disk.xy).mul(vec2(1.6, 5));
        const shadow = exp(
          dot(delta, delta)
            .negate()
            .sub(abs(disk.z.sub(1.68)).mul(2))
        );
        c.mulAssign(
          shadow
            .mul(0.53)
            .mul(smoothstep(1.43, 1.48, p.z))
            .mul(smoothstep(0.78, 1.1, disk.z))
            .oneMinus()
        );
      });
    }
    c.mulAssign(intensity);
    c.addAssign(fleck.mul(length(ink.rgb).mul(0.012).add(0.016)).mul(min(1, length(c).mul(2.1))));
    return vec4(c, 1);
  });
}

// World-space noise keeps the grain and the light through the blinds still.
const field = Fn(
  ([p]) => {
    const i = cell(p);
    const f = smoothstep(0, 1, fract(p));
    return mix(
      mix(grain(i), grain(i.add(vec2(1, 0))), f.x),
      mix(grain(i.add(vec2(0, 1))), grain(i.add(1)), f.x),
      f.y
    );
  },
  { p: 'vec2', return: 'float' }
);

const poolLight = (p) => exp(dot(p, p).negate());
function finish(c) {
  const tint = mix(c.mul(vec3(0.69, 0.89, 1.11)), c, warmth);
  return vec4(tint.add(grain(pixel).sub(0.5).mul(0.019)).mul(intensity).mul(quiet.mul(0.5).oneMinus()), 1);
}

export const wallZ = -3.35;
export function floor(scene, shadows) {
  const plaster = surface(() => {
    const p = positionWorld.xy;
    const mottling = field(p.mul(1.25))
      .mul(0.44)
      .add(field(p.mul(4)).mul(0.25))
      .add(field(p.mul(21)).mul(0.15))
      .add(field(p.mul(95)).mul(0.16));
    const wall = vec3(0.145, 0.224, 0.253).mul(mottling.mul(0.31).add(0.83));
    const st = vec2(p.x.sub(p.y.mul(0.25)), p.y.sub(p.x.mul(0.32)));
    const slat = sin(st.y.mul(9.8).add(0.8)).mul(0.5).add(0.5);
    const frame = smoothstep(0.025, 0.32, abs(st.x.add(1.6)));
    const window = smoothstep(-5.2, -2.1, st.x)
      .mul(smoothstep(-0.9, 0.92, st.y))
      .mul(frame);
    const sky = poolLight(p.sub(vec2(2.6, 3.4)).mul(vec2(0.16, 0.3)));
    const leaves = field(p.mul(0.98)).add(field(p.mul(3.15)).mul(0.42));
    const c = wall.mul(sky.mul(0.66).add(0.72)).toVar();
    c.addAssign(
      vec3(0.39, 0.38, 0.29)
        .mul(window)
        .mul(slat.mul(0.78).add(0.15))
        .mul(sky)
        .mul(smoothstep(0.14, 0.84, leaves))
    );
    c.mulAssign(
      poolLight(p.sub(vec2(-0.85, 0.74)).mul(vec2(0.43, 0.63)))
        .mul(0.58)
        .oneMinus()
    );
    c.mulAssign(smoothstep(-0.1, 1.4, p.y).mul(0.53).add(0.47));
    c.mulAssign(exp(p.y.mul(-11)).mul(0.54).oneMinus());
    return finish(c);
  });
  const wall = new T.Mesh(new T.PlaneGeometry(72, 36), plaster);
  wall.position.set(0, 18, wallZ);
  scene.add(wall);

  const walnut = surface(() => {
    const p = positionWorld.xz;
    const slow = field(p.mul(vec2(0.42, 1.38)));
    const v = p.y.add(slow.mul(0.085)).add(sin(p.x.mul(0.83).add(p.y.mul(1.85))).mul(0.035));
    const board = cell(p.y.add(0.24).mul(0.93));
    const band = field(vec2(p.x.mul(0.68), v.mul(6)));
    const px = fwidth(v);
    const fibres = mix(field(vec2(p.x.mul(2.2), v.mul(58))), 0.5, smoothstep(0.009, 0.039, px));
    const pores = mix(field(vec2(p.x.mul(9), v.mul(183))), 0.5, smoothstep(0.003, 0.019, px));
    const rings = sin(v.mul(92).add(band.mul(9)).add(fibres.mul(3)));
    const tint = slow
      .mul(0.17)
      .add(band.mul(0.3))
      .add(fibres.mul(0.23))
      .add(pores.mul(0.19))
      .add(grain(vec2(board, 7)).mul(0.14))
      .add(rings.mul(0.052));
    const wood = mix(vec3(0.265, 0.12, 0.067), vec3(0.599, 0.373, 0.215), tint);
    const sky = poolLight(p.sub(vec2(3, 0.3)).mul(vec2(0.26, 0.47)));
    const c = wood.mul(vec3(0.67, 0.72, 0.78).add(sky.mul(0.43))).toVar();
    c.addAssign(vec3(0.117, 0.15, 0.17).mul(sky).mul(fibres.mul(0.3).add(0.5)));
    c.mulAssign(smoothstep(-3.35, -1.25, p.y).mul(0.48).add(0.52));
    c.mulAssign(texture(shadows, p.mul(vec2(1, -1)).div(14).add(0.5)).rgb);
    return finish(c);
  });
  const wood = new T.Mesh(new T.PlaneGeometry(72, 52), walnut);
  wood.rotation.x = -Math.PI / 2;
  wood.position.y = -0.003;
  scene.add(wood);
}

export function glassMaterial(display) {
  const art = texture(display),
    signal = uniform(0),
    live = uniform(0);
  return surface(
    () => {
      const st = uv(),
        off = st.mul(2).sub(1);
      const n = normalWorldGeometry;
      const v = normalize(cameraPosition.sub(positionWorld));
      const r = reflect(v.negate(), n);
      const fresnel = pow(max(0, dot(n, v)).oneMinus().max(0), 2);
      const curve = dot(off, off);
      const tc = st.add(off.mul(curve).mul(0.0029));
      const bleed = vec2(0.00062, 0).mul(curve.add(0.3));
      const rgb = vec3(art.sample(tc.add(bleed)).r, art.sample(tc).g, art.sample(tc.sub(bleed)).b).toVar();
      const density = smoothstep(0.0013, 0.0042, fwidth(tc.y)).oneMinus();
      const lines = cos(tc.y.mul(6.28318 * 292));
      rgb.mulAssign(density.mul(0.07).mul(lines.add(1)).oneMinus());
      // The beam contracts into a bright horizontal line between chapters.
      const scan = abs(off.y).sub(signal.oneMinus());
      rgb.mulAssign(smoothstep(-0.002, 0.002, scan).oneMinus());
      const glow = (power) => exp(abs(scan).mul(-power));
      rgb.addAssign(
        vec3(0.94, 0.97, 0.92)
          .mul(smoothstep(0, 0.05, signal))
          .mul(glow(320).add(glow(66).mul(0.24)))
      );
      const edge = pow(abs(off.y), 5)
        .mul(0.23)
        .add(pow(abs(off.x), 5).mul(0.21))
        .add(curve.mul(0.082))
        .oneMinus();
      const soft = exp(length(off.sub(vec2(-0.36, 0.48))).mul(-2.3));
      const dark = vec3(0.051, 0.073, 0.069).add(vec3(0.056, 0.062, 0.061).mul(soft));
      const c = dark
        .mul(live.mul(0.65).oneMinus())
        .add(rgb.mul(signal.mul(0.54).oneMinus()))
        .mul(edge)
        .toVar();
      const box = smoothstep(0.035, 0.26, r.y.sub(r.x.mul(0.14))).mul(smoothstep(0.41, 0.73, r.y).oneMinus());
      const band = smoothstep(-0.31, 0.74, r.x).oneMinus();
      const spec = box.mul(band).mul(smoothstep(0.18, 0.72, r.x.negate()).mul(0.14).add(0.17));
      const window = smoothstep(0.018, 0.083, abs(r.x.add(r.y.mul(0.78)).add(0.1))).oneMinus();
      c.addAssign(
        vec3(0.91, 0.93, 0.93)
          .mul(spec.add(window.mul(0.057)).add(fresnel.mul(0.37)))
          .mul(live.mul(0.76).oneMinus())
      );
      c.addAssign(vec3(0.032, 0.017, 0.012).mul(smoothstep(0.6, 1, r.x)));
      c.addAssign(grain(pixel).sub(0.5).mul(0.018));
      return vec4(c, 1);
    },
    { uniforms: { art, signal, live } }
  );
}
