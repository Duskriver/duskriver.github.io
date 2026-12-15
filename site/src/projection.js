import * as T from 'three/webgpu';
import { mix } from './direction.js';

const pos = new T.Vector3();
const bounds = new T.Box2();

// Project the rest position through the moving camera, interpolate the
// apparent height, then recover the perspective depth of the actual paper.
export function fly(print, camera, view, half, fit, x = 0, y = 0) {
  const { motion: m, progress } = view;
  const proj = camera.projectionMatrix.elements;
  const start = -pos.copy(print.position).applyMatrix4(camera.matrixWorldInverse).z;
  if (!progress) return start;
  pos.copy(print.position).project(camera);
  const target = mix(((half * proj[5]) / start) * (1 + 0.045 * m.lift), fit, m.sweep) + m.push;
  const distance = (half * proj[5]) / target;
  pos.x = pos.x * (1 - m.sweep) + m.dx / camera.aspect;
  pos.y = pos.y * (1 - m.sweep) + m.dy;
  print.position
    .set(((pos.x + proj[8]) * distance) / proj[0], ((pos.y + proj[9]) * distance) / proj[5], -distance)
    .applyMatrix4(camera.matrixWorld);
  print.quaternion.slerp(camera.quaternion, m.align);
  print.rotateY(m.yaw + 0.27 * x);
  print.rotateX(m.pitch + 0.19 * y);
  print.rotateZ(m.roll - 0.028 * x);
  return distance;
}

export function track(print, camera, canvas, view, width, height, z) {
  if (!view.available && !view.progress) return;
  print.updateMatrixWorld();
  bounds.makeEmpty();
  for (const dx of [-1, 1])
    for (const dy of [-1, 1]) {
      pos
        .set((dx * width) / 2, (dy * height) / 2, z)
        .applyMatrix4(print.matrixWorld)
        .project(camera);
      bounds.expandByPoint({
        x: (pos.x + 1) * 0.5 * canvas.clientWidth,
        y: (1 - pos.y) * 0.5 * canvas.clientHeight,
      });
    }
  view.updateBounds(bounds.min.x, bounds.min.y, bounds.max.x, bounds.max.y);
}
