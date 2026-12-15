import { sRGBTransferOETF, texture, uniform, vec4 } from 'three/tsl';
import { surface } from './materials.js';
import * as T from 'three/webgpu';
import { makeArt } from './machine.js';
import { light } from './studio.js';
import { fly, track } from './projection.js';
import { ease, mix } from './direction.js';
import { offline } from './images.js';

export const thumbnail = __RESUME_PREVIEW__;
export const fullResume = () => offline.then((images) => images?.resume || 'assets/resume.webp');

const width = 1.38;
const height = width * Math.SQRT2;
const angle = 0.12;
const x = -2.91,
  z = 2.1;
const white = new T.Color(0xffffff);

export function makeResume(renderer, scene, camera, invalidate) {
  const loader = new T.TextureLoader();
  const preview = loader.load(thumbnail, invalidate);
  preview.colorSpace = T.SRGBColorSpace;
  const page = texture(preview);
  let requested = false;
  function prepare() {
    if (requested) return;
    requested = true;
    fullResume().then((src) => {
      loader.load(
        src,
        (image) => {
          image.colorSpace = T.SRGBColorSpace;
          image.anisotropy = 4;
          page.value = image;
          preview.dispose();
          invalidate();
        },
        undefined,
        () => {
          requested = false;
        }
      );
    });
  }
  const tint = uniform(new T.Color());
  // The original sheet was lit in linear space. Keep its linear values in
  // the aperture buffer, applying the display transfer only on the canvas.
  const onscreen = uniform(true).onRenderUpdate(() => renderer.getRenderTarget() === null);
  const paper = surface(
    () => {
      const rgb = page.rgb.mul(tint);
      return vec4(onscreen.select(sRGBTransferOETF(rgb), rgb), 1);
    },
    { transparent: true }
  );
  const print = new T.Mesh(new T.PlaneGeometry(width, height), paper);
  // The shadow stays on the wood and fades as the sheet clears the desk.
  const shade = makeArt(256, 352, (ctx) => {
    ctx.filter = 'blur(6px)';
    ctx.fillRect(16, 16, 224, 320);
  });
  const shadow = new T.Mesh(
    new T.PlaneGeometry((width * 256) / 224, (height * 352) / 320),
    new T.MeshBasicNodeMaterial({ map: shade, transparent: true, depthWrite: false })
  );
  shadow.position.set(x - 0.04, 0.004, z + 0.04);
  shadow.renderOrder = -1;
  shadow.rotation.set(-Math.PI / 2, angle, 0, 'YXZ');
  scene.add(shadow, print);

  function compose(view) {
    const { progress, hover, motion } = view;
    const lift = motion.lift;
    const brightness = light.intensity.value * (1 - light.quiet.value * 0.78);
    shadow.material.opacity = (0.84 - 0.28 * hover) * ease(0.26, 0, progress);
    print.position.set(x, 0.024 + 0.09 * hover + 0.42 * lift, z);
    print.rotation.set(-Math.PI / 2 + 0.055 * hover, angle, 0, 'YXZ');
    tint.value
      .setHex(0xead6b3)
      .lerp(white, motion.focus + 0.35 * hover)
      .multiplyScalar(mix(brightness, 1, motion.focus));
    const pull = ease(0.35, 0.91, progress);
    const fit = Math.min(0.838, 0.806 * camera.aspect * Math.SQRT2);
    const distance = fly(print, camera, view, height / 2, fit, view.lookX * pull, view.lookY * pull);
    print.layers.set(motion.focus ? 1 : 0);
    track(print, camera, renderer.domElement, view, width, height, 0);
    return { print, distance };
  }
  return { compose, prepare };
}

export function flatResume(button, view) {
  if (!view.available) return;
  const { motion: m } = view;
  const short = Math.min(innerWidth, innerHeight);
  const width = mix(short * 0.2, Math.min(innerWidth * 0.806, innerHeight * 0.838 / Math.SQRT2), m.sweep);
  const h = width * Math.SQRT2;
  const x = innerWidth * mix(0.21, 0.5, m.sweep) - width / 2;
  const y = innerHeight * (mix(0.71, 0.5, m.sweep) - m.dy / 2) - h / 2;
  view.updateBounds(x, y, x + width, y + h);
  button.style.width = width + 'px';
  button.style.height = h + 'px';
  button.style.transform = `translate3d(${x}px,${y}px,0) perspective(900px) rotateY(${view.lookX * 12}deg) rotateX(${(1 - m.align) * 45 - view.lookY * 9}deg) rotate(${m.roll - 0.18 * (1 - m.align)}rad)`;
}
