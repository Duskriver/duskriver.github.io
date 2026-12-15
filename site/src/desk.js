import * as T from 'three/webgpu';
import { Parts, makeArt } from './machine.js';
import { placement as handheld } from './ame.js';
import { wallZ } from './studio.js';

// A groove through a brass-trimmed walnut block holds the print by its lower edge.
function printStand() {
  const wood = new Parts();
  wood.box(0.82, 0.024, 0.368, 0.01, 0, 0.014, 0, 0x53311e);
  wood.box(0.848, 0.069, 0.393, 0.013, 0, 0.053, 0, 0x98522f);
  wood.box(0.849, 0.012, 0.394, 0.003, 0, 0.056, 0, 0xeeb25d);
  for (const side of [-1, 1]) {
    wood.box(0.846, 0.053, 0.168, 0.01, 0, 0.107, 0.112 * side, 0xba7447);
  }
  wood.box(0.814, 0.006, 0.062, 0, 0, 0.088, 0, 0x211817);
  const stand = wood.mesh(null, 'stand');
  // Keep the left edge of the print beyond the widest bend in the mouse cord.
  stand.position.set(3.92, 0, 1.42);
  stand.rotation.y = -0.12;
  return stand;
}

// The wall anchor and contact shadow stay behind as the photograph lifts away.
function photoMount() {
  const mount = new T.Group();
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicNodeMaterial({ color: new T.Color(0x100c0b).convertLinearToSRGB(), transparent: true, opacity: 0.62 })
  );
  shadow.position.set(-0.031, 0, 0.014);
  mount.add(shadow);
  mount.rotation.z = 0.105;
  return { mount, shadow };
}

// Bake soft contact shadows once, in tabletop coordinates, with no runtime shadow passes.
function shadows(stand) {
  const { x, z } = stand.position;
  return makeArt(1024, 1024, (c) => {
    c.fillStyle = '#fff';
    c.fillRect(0, 0, 1024, 1024);
    c.translate(512, 512);
    c.scale(1024 / 14, 1024 / 14);
    function cast(x, z, w, d, r, blur, alpha, angle = 0) {
      c.save();
      c.translate(x, z);
      c.rotate(-angle);
      c.fillStyle = '#000';
      c.globalAlpha = 1 - (1 - alpha) ** (1 / 24);
      for (let i = 0; i < 24; i++) {
        const b = (i / 24 - 0.28) * blur;
        c.beginPath();
        c.roundRect(-w / 2 - b, -d / 2 - b, w + 2 * b, d + 2 * b, Math.max(0.001, r + b));
        c.fill();
      }
      c.restore();
    }
    // A broad shadow underneath the kickstand and a narrow one at the lower rim.
    const { x: cx, z: cz, yaw } = handheld;
    cast(cx + 0.07, cz - 0.15, 2.08, 0.54, 0.14, 0.72, 0.67, yaw);
    cast(cx, cz, 1.76, 0.46, 0.08, 0.25, 0.85, yaw);
    cast(cx + Math.sin(yaw) * 0.226, cz + Math.cos(yaw) * 0.226, 1.71, 0.102, 0.04, 0.075, 0.96, yaw);
    cast(0.17, -0.25, 2.7, 2.72, 0.39, 1.84, 0.72);
    cast(0, -0.04, 2.53, 2.55, 0.075, 0.27, 0.94);
    cast(-0.09, 2.61, 3.38, 1.38, 0.11, 0.47, 0.69);
    cast(-0.09, 2.65, 3.33, 1.35, 0.053, 0.12, 0.94);
    cast(2.12, 2.52, 0.64, 0.86, 0.1, 0.41, 0.67, -0.116);
    cast(2.12, 2.56, 0.58, 0.84, 0.07, 0.08, 0.94, -0.116);
    cast(x, z, 1.01, 0.51, 0.07, 0.42, 0.73, stand.rotation.y);
    cast(x, z, 0.85, 0.393, 0.02, 0.09, 0.98, stand.rotation.y);
  });
}

export function furnish(scene) {
  const stand = printStand();
  const { mount: card, shadow } = photoMount();
  scene.add(stand, card);

  function arrange(aspect) {
    if (aspect < 0.64) card.position.set(-3.02, 4.02, wallZ);
    else if (aspect < 0.95) card.position.set(-3.35, 3.88, wallZ);
    else if (aspect <= 1.08) card.position.set(-5.13, 3.55, wallZ);
    else {
      const room = T.MathUtils.smoothstep(aspect, 1.13, 1.6);
      card.position.set(-5.12 - 0.68 * room, 2.81 - 0.66 * room, wallZ);
    }
  }
  return { shadows: shadows(stand), arrange, stand, mount: card, shadow };
}
