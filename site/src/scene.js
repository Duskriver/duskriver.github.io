import * as T from 'three/webgpu';
import { floor, light } from './studio.js';
import { buildMachine, floppyDisk } from './machine.js';
import { makeAme } from './ame.js';
import { furnish } from './desk.js';
import { lens, ease, mix, signal } from './direction.js';
import { makeDisplay } from './display.js';
import { makeResume } from './resume.js';
import { makePhoto } from './photo.js';
import { makeAperture } from './aperture.js';
import { makePrint } from './card.js';
import { followPrint } from './flight.js';

export async function createScene(canvas, invalidate, onLost, forceWebGL = false) {
  const renderer = new T.WebGPURenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
    forceWebGL,
  });
  renderer.outputColorSpace = T.LinearSRGBColorSpace;
  await renderer.init();
  const gpu = renderer.backend.isWebGPUBackend === true;
  canvas.dataset.backend = gpu ? 'webgpu' : 'webgl2';
  renderer.onDeviceLost = () => {
    onLost(gpu);
    renderer.dispose().catch((error) => console.warn('Could not release the lost device:', error));
  };
  const display = makeDisplay(invalidate, true);
  renderer.setClearColor(0, 0);
  const texture = new T.CanvasTexture(display.canvas);
  const writing = new T.CanvasTexture(display.writing);
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.12, 85);
  camera.coordinateSystem = renderer.coordinateSystem;
  const { group, crt } = buildMachine(texture);
  const disk = floppyDisk();
  const desk = furnish(scene);
  const trackAme = makeAme(scene, camera, canvas, invalidate);
  floor(scene, desk.shadows);
  scene.add(group, disk);
  const print = makePrint(renderer, scene, camera, desk.stand, invalidate);
  const resume = makeResume(renderer, scene, camera, invalidate);
  const photo = makePhoto(renderer, scene, camera, desk);
  const expose = makeAperture(renderer, scene, camera);
  const rad = Math.PI / 180;
  let w = 0,
    h = 0;
  const pointer = new T.Vector2(),
    caster = new T.Raycaster();
  function onScreen(x, y) {
    pointer.set((2 * x) / w - 1, 1 - (2 * y) / h);
    caster.setFromCamera(pointer, camera);
    return caster.intersectObject(crt).length > 0;
  }
  function render(state) {
    const { t, px, py, portrait, reduced, intro } = state;
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    if (canvas.clientWidth !== w || canvas.clientHeight !== h) {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(3700000 / (w * h))));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      desk.arrange(camera.aspect);
    }
    const wall = state.photo.progress > 0;
    const reading = state.paper.progress > 0;
    // Only the photograph tilts. Keep the room and its cached blur still.
    const view = wall ? { ...state.photo, lookX: 0, lookY: 0 } : reading ? state.paper : state.card;
    const { motion, lookX, lookY } = view;
    const shot = lens(t, camera.aspect, portrait, px, py);
    followPrint(shot, motion, lookX, lookY, wall, reading);
    const { x, y, z, az, el, roll, fov, h: gate, u, v } = shot;
    camera.fov = fov;
    const dist = (gate * (1 + 0.085 * intro)) / 2 / Math.tan((fov * rad) / 2);
    camera.position.setFromSphericalCoords(
      dist,
      Math.PI / 2 - (el - 4 * intro) * rad,
      (az + 10 * intro) * rad
    );
    camera.position.x += x;
    camera.position.y += y;
    camera.position.z += z;
    camera.lookAt(x, y, z);
    camera.rotateZ(roll * rad);
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = 1 - 2 * u;
    camera.projectionMatrix.elements[9] = 2 * v - 1;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const focus = ease(1.78, 2.53, t) * ease(10.38, 9.66, t);
    light.intensity.value = 1 - 0.53 * focus;
    light.spill.value = focus;
    light.quiet.value = 0.64 * focus + 0.73 * ease(10.01, 10.59, t);
    light.warmth.value =
      1 - 0.66 * ease(1.97, 2.74, t) * ease(4.39, 3.6, t) - 0.65 * ease(5.68, 6.67, t) * ease(8.41, 7.6, t);
    disk.visible = t > 0.14 && t < 1.57;
    if (disk.visible) {
      const lift = ease(0.25, 0.98, t),
        center = ease(0.46, 1.1, t),
        insert = ease(1.04, 1.57, t);
      // Start below the frame, including on tall screens that see more of the desk.
      const approach = ease(0.55, 0.14, t) * Math.max(2.3, gate - 3.2);
      disk.position.set(
        mix(0.86, 0.525, center),
        mix(0.52, 0.942, lift),
        // The trailing edge must clear the dark back of the slot before we hide the disk.
        mix(4.75, 2.02, lift) + approach - insert * 1.28
      );
      disk.rotation.set(mix(0.82, 0, center), mix(-0.5, 0, center), mix(0.2, 0, center));
    }
    if (disk.visible) light.disk.value.copy(disk.position);
    else light.disk.value.set(4, 0, 3);
    const pulse = signal(t, reduced);
    const live = crt.material.uniforms;
    live.live.value = focus;
    live.signal.value = pulse;
    if (display.draw(state)) {
      live.art.value = state.mode === 'hello' ? writing : texture;
      live.art.value.needsUpdate = true;
    }
    camera.updateMatrixWorld();
    trackAme(state.available);
    const card = print.compose(state.card, state.language);
    const picture = photo(state.photo);
    const sheet = resume.compose(state.paper);
    const subject = wall ? picture : reading ? sheet : card;
    expose(subject.print, view, subject.distance);
    return card.live;
  }
  return { render, onScreen, prepareCard: print.prepare, prepareResume: resume.prepare };
}
