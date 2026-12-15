import * as T from 'three/webgpu';
import { texture, uv, vec4, smoothstep, length, max, abs, vec2, vec3 } from 'three/tsl';
import { Parts, makeArt, print } from './machine.js';
import { light } from './studio.js';
import { surface } from './materials.js';
import { track } from './projection.js';

// Geometry in millimetres, scaled into the desktop scene as one unit.
export const placement = { x: -3.21, z: 0.235, yaw: 0.28 };
const graphite = 0x242633,
  rubber = 0x2a2b30,
  inset = 0x101016;

// Form the outer corners separately from the flat rail on the inner edge.
function grip(p, s, c) {
  const outline = new T.Shape();
  outline.moveTo(90.3, -49.8);
  outline.lineTo(94, -49.8);
  outline.bezierCurveTo(109, -49.8, 119.6, -39.8, 119.6, -24);
  outline.lineTo(119.6, 24);
  outline.bezierCurveTo(119.6, 39.8, 109, 49.8, 94, 49.8);
  outline.lineTo(90.3, 49.8);
  outline.closePath();
  const geo = new T.ExtrudeGeometry(outline, {
    depth: 10,
    bevelSize: 1.16,
    bevelThickness: 1.75,
    bevelSegments: 5,
    curveSegments: 18,
  });
  if (s === -1) geo.rotateZ(Math.PI);
  p.add(geo.translate(0, 0, -5), c);
  p.box(1.5, 98.5, 10.2, 0.55, s * 88.77, 0, -0.28, 0x111219);
  // Two stepped shoulder buttons follow the curved shell.
  const arc = new T.Shape();
  arc.moveTo(94, 49);
  arc.lineTo(94, 52.8);
  arc.bezierCurveTo(110.7, 52.8, 121.3, 43, 121.3, 28);
  arc.lineTo(116, 28);
  arc.lineTo(94, 49);
  for (const [z, d, col] of [
    [-6.7, 7, 0x202127],
    [-11.5, 3.9, 0x353639],
  ]) {
    const key = new T.ExtrudeGeometry(arc, {
      depth: d,
      bevelThickness: 0.52,
      bevelSize: 0.35,
      bevelSegments: 3,
    });
    if (s === -1) key.rotateY(Math.PI).translate(0, 0, d);
    p.add(key.translate(0, 0, z), col);
  }
}

// Axially symmetric key caps with a soft lip and a concave thumb surface.
function turn(p, x, y, section, c) {
  p.add(
    new T.LatheGeometry(
      section.map(([r, h]) => new T.Vector2(r, h)),
      24
    )
      .rotateX(Math.PI / 2)
      .translate(x, y, 0),
    c
  );
}

function disk(p, x, y, r, z, d, c) {
  turn(
    p,
    x,
    y,
    [
      [r, z],
      [r, z + d * 0.72],
      [r * 0.95, z + d],
      [0, z + d],
    ],
    c
  );
}

function stick(p, x, y) {
  disk(p, x, y, 8.1, 6.52, 0.62, inset);
  turn(
    p,
    x,
    y,
    [
      [7.6, 7],
      [7.25, 8],
      [6.2, 9.1],
      [4, 10],
      [3.6, 11.8],
      [0, 12],
    ],
    0x36373b
  );
  turn(
    p,
    x,
    y,
    [
      [3, 11],
      [6.7, 11.3],
      [7.65, 12.2],
      [7.85, 13],
      [7.84, 14.7],
      [7.5, 15.25],
      [6.55, 15.74],
      [6.2, 15.68],
      [5.88, 15.21],
      [5.65, 15.27],
      [5.21, 15.63],
      [3, 15.42],
      [0, 15.32],
    ],
    rubber
  );
  turn(
    p,
    x,
    y,
    [
      [6.29, 15.66],
      [5.95, 15.3],
      [5.7, 15.35],
      [5.55, 15.47],
    ],
    0x111219
  );
}

function key(p, x, y) {
  disk(p, x, y, 4.17, 6.52, 0.56, inset);
  turn(
    p,
    x,
    y,
    [
      [3.62, 6.93],
      [3.62, 8.56],
      [3.44, 9.01],
      [3.01, 9.29],
      [0, 9.45],
    ],
    0x292a31
  );
}

function controls(p, body) {
  const step = 9.43;
  const normals = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  for (const s of [-1, 1]) {
    const x = s * 104.53,
      y = s < 0 ? -5 : 23.35;
    stick(p, x, s < 0 ? 22.85 : -5.25);
    normals.forEach(([dx, dy]) => key(p, x + dx * step, y + dy * step));
    // Small local contact shadows remain attached to the controls as the camera moves.
    const shade = makeArt(128, 360, (c) => {
      c.translate(64, 180);
      c.scale(4, -4);
      function shadow(cx, cy, r, dx, dy, alpha, blur) {
        const grad = c.createRadialGradient(cx + dx, cy + dy, r - blur, cx + dx, cy + dy, r + blur);
        grad.addColorStop(0, 'rgba(0,0,0,' + alpha + ')');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = grad;
        c.fillRect(-16, -45, 32, 90);
      }
      const stickY = s < 0 ? 22.85 : -5.25;
      shadow(0, stickY, 8.2, 1.1, -2.1, 0.42, 3.2);
      shadow(0, stickY, 8.1, 0.1, -0.4, 0.43, 1.2);
      for (const [dx, dy] of normals) shadow(dx * step, y + dy * step, 4.05, 0.28, -0.7, 0.52, 1.25);
      shadow(-s * 6.1, -25.75, 4.95, 0, -0.52, 0.35, 1.0);
    });
    const ao = new T.Mesh(
      new T.PlaneGeometry(32, 90),
      new T.MeshBasicNodeMaterial({
        map: shade,
        transparent: true,
        depthWrite: false,
      })
    );
    ao.position.set(x, 0, 6.79);
    body.add(ao);
    const legends = makeArt(256, 256, (c) => {
      c.translate(128, 128);
      c.scale(8, 8);
      c.fillStyle = s > 0 ? '#f1f2f7' : '#08090d';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 4.15px Arial';
      normals.forEach(([dx, dy], i) => {
        c.save();
        c.translate(dx * step, -dy * step);
        if (s > 0) c.fillText('XABY'[i], 0, 0.22);
        else {
          c.rotate((i * Math.PI) / 2);
          c.beginPath();
          c.moveTo(-1.85, 1.35);
          c.lineTo(0, -1.47);
          c.lineTo(1.85, 1.35);
          c.fill();
        }
        c.restore();
      });
    });
    body.add(print(32, 32, legends, x, y, 9.49, 0, 0, 0, 'stand'));
    p.box(7.68, 2.56, 2.25, 0.4, s * 96.55, 40.64, 7.42, 0x191a20);
    if (s > 0) p.box(2.56, 7.68, 2.25, 0.4, s * 96.55, 40.64, 7.42, 0x191a20);
  }
  p.box(8.21, 8.21, 1.3, 0.6, -98.4, -25.71, 6.9, 0x1c1d21);
  disk(p, -98.4, -25.71, 2.94, 7.5, 0.17, 0x0c0d12);
  disk(p, 98.36, -25.75, 5.43, 6.59, 0.68, 0x18191c);
  disk(p, 98.36, -25.75, 4.94, 7.19, 0.3, 0xa6a9ad);
  disk(p, 98.36, -25.75, 4.04, 7.42, 0.51, 0x34363c);
  body.add(
    print(
      6,
      6,
      makeArt(96, 96, (c) => {
        c.fillStyle = '#0c0d11';
        c.beginPath();
        c.moveTo(7, 44);
        c.lineTo(48, 8);
        c.lineTo(89, 44);
        c.lineTo(79, 44);
        c.lineTo(79, 82);
        c.lineTo(17, 82);
        c.lineTo(17, 44);
        c.fill();
        c.clearRect(39, 56, 18, 26);
      }),
      98.36,
      -25.75,
      7.98,
      0,
      0,
      0,
      'stand'
    )
  );
}

function panel(p, body, map) {
  p.box(177, 102, 13, 2, 0, 0, -0.3, graphite);
  p.box(175.92, 100.6, 2.9, 1.44, 0, 0, 5.14, 0x090b10);
  // Power, volume rocker, top vent slots and the two near-black speaker grilles.
  p.box(8, 1.4, 3.7, 0.65, -78.2, 51, 0, 0x393941);
  p.box(18.3, 1.36, 3.67, 0.6, -60, 51, 0, 0x393941);
  p.box(19.4, 0.56, 7.3, 0.26, 69, 51, 0, 0x15161a);
  p.box(18, 0.64, 6.2, 0.31, 69, 51, 0, 0x2d3035);
  const jack = new T.CylinderGeometry(1.85, 1.85, 0.34, 16);
  p.add(jack.translate(46, 51, 0), inset);
  for (let i = 0; i < 6; i++) p.box(3.9, 0.27, 6.4, 0.11, -18.2 + i * 5, 51, 0, 0x050608);
  for (const s of [-1, 1]) p.box(14, 0.82, 0.39, 0.16, s * 69.5, -47.4, 6.51, 0x000105);
  const glass = surface(() => {
    const q = uv().sub(0.5);
    const photo = texture(map, uv()).rgb;
    length(max(abs(q).sub(vec2(0.494, 0.489)), 0))
      .greaterThan(0.009)
      .discard();
    const sky = smoothstep(0.16, 0.81, q.y.sub(q.x.mul(0.51)));
    const color = photo.mul(length(q).mul(-0.23).add(1.174)).add(vec3(0.058, 0.078, 0.093).mul(sky));
    return vec4(color.mul(light.quiet.oneMinus()), 1);
  });
  const screen = new T.Mesh(new T.PlaneGeometry(154.8, 87.075), glass);
  screen.position.z = 6.68;
  body.add(screen);
}

export function makeAme(scene, camera, canvas, invalidate) {
  const group = new T.Group();
  const map = new T.TextureLoader().load(__AME_PREVIEW__, invalidate);
  map.anisotropy = 4;
  const body = new T.Group();
  const p = new Parts();
  panel(p, body, map);
  grip(p, -1, 0x00c6f5);
  grip(p, 1, 0xff413e);
  controls(p, body);
  body.add(p.mesh(null, 'stand'));
  // Tilt on a rear kickstand, keeping the lower rim on the desk.
  const tilt = -0.4;
  body.rotation.x = tilt;
  body.position.set(0, 51 * Math.cos(tilt) - 6.75 * Math.sin(tilt), 9);
  group.add(body);
  const stand = new Parts();
  stand.box(157, 58.9, 2.1, 0.92, 0, 25.3, -13.9, 0x1d1e22, 0.57);
  group.add(stand.mesh(null, 'stand'));
  group.scale.setScalar(0.00855);

  const { x, z, yaw } = placement;
  group.position.set(x, 0, z);
  group.rotation.y = yaw;
  scene.add(group);
  group.updateMatrixWorld();

  // Project the front face, including both grips, through the current camera.
  const link = document.querySelector('#ame-open');
  const view = {
    available: true,
    updateBounds(left, top, right, bottom) {
      // The closing shot can leave only the outer edge of a grip in frame.
      const visibleLeft = Math.max(0, left);
      const visibleRight = Math.min(canvas.clientWidth, right);
      link.hidden =
        visibleRight - visibleLeft < Math.max(44, (right - left) / 2) ||
        bottom < 8 ||
        top > canvas.clientHeight - 8;
      if (link.hidden) return;
      const x = (visibleLeft + visibleRight) / 2;
      link.style.transform = `translate3d(${x}px, ${(top + bottom) / 2}px, 0) translate(-50%, -50%)`;
      link.style.width = visibleRight - visibleLeft + 'px';
      link.style.height = bottom - top + 'px';
    },
  };
  return (available) => {
    if (available) track(body, camera, canvas, view, 242, 102, 7);
    else link.hidden = true;
  };
}
