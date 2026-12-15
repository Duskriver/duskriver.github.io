import {
  exp,
  floor,
  fwidth,
  min,
  mix as blend,
  normalGeometry,
  smoothstep,
  texture as sampler,
  uniform,
  uv,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { surface, grain } from './materials.js';
import * as T from 'three/webgpu';
import { light } from './studio.js';
import { photoSize, photoTilt } from './flight.js';
import { fly, track } from './projection.js';
import { ease, mix } from './direction.js';

const maxHeight = 1.78;
const coverRatio = 1080 / 1617;
const dimensions = (image, aspect) =>
  photoSize(image ? image.naturalWidth / image.naturalHeight : coverRatio, aspect);

// Even a landscape and a portrait share one apparent height at the cut.
function framing(album, aspect) {
  const size = dimensions(album.images[album.index], aspect);
  if (album.shake) {
    const other = album.index === album.source ? album.target : album.source;
    const { height } = dimensions(album.images[other], aspect);
    size.height = mix(size.height, Math.min(height, size.height), album.shake.speed);
  }
  // Align the top edges on the wall and limit the footprint of wide prints.
  size.wallHeight = Math.min(maxHeight, 1.7 / size.width);
  return size;
}

function emulsion({ picture, width, border, focus, over, speed, glint }) {
  return surface(
    () => {
      const st = uv();
      const size = vec2(width, 1);
      const point = st
        .mul(size)
        .sub(border)
        .div(size.sub(border.mul(2)));
      const edge = min(st, st.oneMinus()).mul(size);
      const d = min(edge.x, edge.y).sub(border);
      const aa = fwidth(d).mul(0.5);
      const paper = blend(vec3(0.91, 0.825, 0.684), vec3(1, 0.969, 0.893), focus).add(
        grain(floor(st.mul(1800)))
          .sub(0.5)
          .mul(0.046)
      );
      const drag = vec2(0.015, -0.002).mul(speed);
      const tap = (n) => picture.sample(point.add(drag.mul(n))).rgb;
      const ink = tap(0).mul(2).add(tap(1)).add(tap(-1)).add(tap(2)).add(tap(-2)).div(6);
      const c = blend(paper, ink, smoothstep(aa.negate(), aa, d)).toVar();
      c.mulAssign(
        blend(vec3(1, 0.949, 0.865).mul(light.intensity).mul(light.quiet.oneMinus()), vec3(1), focus)
      );
      c.addAssign(over.mul(0.075));
      const beam = st.x.sub(0.5).add(st.y.sub(0.5).mul(0.22)).sub(glint.mul(0.87));
      c.addAssign(
        vec3(1, 0.91, 0.73)
          .mul(speed)
          .mul(exp(beam.mul(beam).mul(-40)).mul(0.33).add(0.08))
      );
      return vec4(normalGeometry.z.lessThan(0.5).select(vec3(0.92, 0.84, 0.71), c), 1);
    },
    { transparent: true }
  );
}

export function makePhoto(renderer, scene, camera, { mount, shadow }) {
  const uniforms = {
    picture: sampler(),
    width: uniform(1),
    border: uniform(0),
    focus: uniform(0),
    over: uniform(0),
    speed: uniform(0),
    glint: uniform(0),
  };
  const print = new T.Mesh(new T.BoxGeometry(1, 1, 0.006), emulsion(uniforms));
  scene.add(print);
  const textures = new Map();
  function texture(image) {
    if (!image) return null;
    if (!textures.has(image)) {
      const tex = new T.Texture(image);
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      textures.set(image, tex);
    }
    return textures.get(image);
  }
  return function compose(view) {
    const { album, hover, motion, progress } = view;
    const { images, index, shake } = album;
    const { width, height, border, wallHeight } = framing(album, camera.aspect);
    const offset = (maxHeight - wallHeight) / 2;
    const paperHeight = mix(wallHeight, maxHeight, motion.sweep);
    const { yaw, pitch } = photoTilt(view);
    const u = uniforms;
    if (images[index]) u.picture.value = texture(images[index]);
    u.width.value = width;
    u.border.value = border;
    u.focus.value = motion.focus;
    u.over.value = hover;
    u.speed.value = shake?.speed ?? 0;
    u.glint.value = shake?.glint ?? 0;
    shadow.scale.set(wallHeight * width + 0.016, wallHeight + 0.016, 1);
    shadow.position.y = offset - 0.044;
    shadow.material.opacity = 0.62 * (1 - ease(0, 0.18, progress));
    print.visible = !!images[index];
    shadow.visible = print.visible;
    print.layers.set(motion.focus ? 1 : 0);
    print.position.set(0, offset, 0).applyQuaternion(mount.quaternion).add(mount.position);
    print.position.z += 0.049 + 0.082 * hover + 0.26 * motion.lift;
    print.quaternion.copy(mount.quaternion);
    print.rotateX(-0.052 * hover);
    print.scale.set(paperHeight * width, paperHeight, 1);
    const distance = fly(print, camera, view, paperHeight / 2, height);
    if (shake) {
      // Upload the next texture ahead of the fast stroke.
      if (index !== album.target && !textures.has(images[album.target]))
        renderer.initTexture(texture(images[album.target]));
      print.translateX(shake.x * paperHeight * width);
      print.translateY(shake.y * paperHeight);
      print.scale.multiplyScalar(shake.scale);
      print.rotateZ(shake.roll * Math.min(1, width));
      print.rotateX(shake.pitch);
      print.rotateY(shake.yaw);
    }
    print.rotateY(yaw);
    print.rotateX(pitch);
    if (!shake) track(print, camera, renderer.domElement, view, 1, 1, 0.003);
    return { print, distance };
  };
}

// Without a 3D backend the same viewer drives a full-resolution CSS print.
export function flatPhoto(button, view) {
  if (!view.available) return;
  const { album, motion: m } = view;
  const { shake } = album;
  const img = album.images[album.index];
  if (!img) return;
  const { width, height, border, wallHeight } = framing(album, innerWidth / innerHeight);
  const { yaw, pitch } = photoTilt(view);
  const h = mix(
    (Math.min(innerWidth * 0.22, innerHeight * 0.21) * wallHeight) / maxHeight,
    height * innerHeight,
    m.sweep
  );
  const w = h * width;
  const left = innerWidth * mix(0.2, 0.5, m.sweep) - w / 2 + (shake?.x ?? 0) * w;
  const top = innerHeight * mix(0.24, 0.5, m.sweep) - h / 2 - (shake?.y ?? 0) * h;
  if (!shake) view.updateBounds(left, top, left + w, top + h);
  const turn = shake
    ? `scale(${shake.scale}) rotate(${-shake.roll * Math.min(1, width)}rad) rotateX(${-shake.pitch}rad) rotateY(${shake.yaw}rad)`
    : `rotate(${-0.105 * (1 - m.align) + m.roll}rad)`;
  Object.assign(button.style, {
    width: w + 'px',
    height: h + 'px',
    borderWidth: h * border + 'px',
    backgroundImage: 'url(' + img.src + ')',
    transform: `translate3d(${left}px,${top}px,0) perspective(${Math.max(900, h * 2)}px) ${turn} rotateY(${yaw}rad) rotateX(${-pitch}rad)`,
  });
}
