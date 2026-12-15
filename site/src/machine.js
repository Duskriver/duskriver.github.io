import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { plastic, glassMaterial } from './studio.js';

const PI = Math.PI;
const abs = 0xf2e6d1,
  back = 0xd8c9b4,
  shadow = 0x423d38;
const rgb = (hex, gain = 1) => new T.Color(hex).convertLinearToSRGB().multiplyScalar(gain).toArray();

// Each profile is [width, height, corner radius, depth, x, y, local occlusion].
// Adjacent sections share vertices to soften the transition across the bevel.
function outline([w, h, r, z, x = 0, y = 0], steps = 8) {
  const points = [];
  for (let quadrant = 0; quadrant < 4; quadrant++) {
    const ox = x + (quadrant === 0 || quadrant === 3 ? 1 : -1) * (w / 2 - r);
    const oy = y + (quadrant < 2 ? 1 : -1) * (h / 2 - r);
    for (let j = 0; j <= steps; j++) {
      const t = ((quadrant + j / steps) * PI) / 2;
      points.push(new T.Vector2(ox + r * Math.cos(t), oy + r * Math.sin(t)));
    }
  }
  return points;
}

function loft(sections, color, steps) {
  const points = [],
    shade = [],
    faces = [],
    uv = [];
  sections.forEach((section, i) => {
    const ring = outline(section, steps);
    const n = ring.length;
    const tint = rgb(color, section[6]);
    ring.forEach((v, j) => {
      points.push(v.x, v.y, section[3]);
      shade.push(...tint);
      uv.push(j / n, i / (sections.length - 1));
      if (i) {
        const a = (i - 1) * n + j,
          b = (i - 1) * n + ((j + 1) % n);
        faces.push(a, b, a + n, a + n, b, b + n);
      }
    });
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(shade, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}

function flat(section, holes = []) {
  const shape = new T.Shape(outline(section));
  shape.holes = holes.map((h) => new T.Path(outline(h)));
  return new T.ShapeGeometry(shape, 8).translate(0, 0, section[3]);
}

export function makeArt(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'));
  const tex = new T.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

export function print(w, h, tex, x, y, z, rx = 0, ry = 0, rz = 0) {
  const plane = new T.Mesh(new T.PlaneGeometry(w, h), plastic(tex));
  plane.position.set(x, y, z);
  plane.rotation.set(rx, ry, rz);
  return plane;
}

// Build disconnected small parts in local space, then batch the static plastic
// into a single mesh. Key legends use one more draw call for the whole keyboard.
export class Parts {
  pieces = [];
  boxes = new Map();
  add(geo, color) {
    if (color !== undefined) {
      const col = rgb(color),
        data = new Float32Array(geo.attributes.position.count * 3);
      for (let i = 0; i < data.length; i += 3) {
        data[i] = col[0];
        data[i + 1] = col[1];
        data[i + 2] = col[2];
      }
      geo.setAttribute('color', new T.BufferAttribute(data, 3));
    }
    this.pieces.push(geo.index ? geo.toNonIndexed() : geo);
  }
  box(w, h, d, r, x, y, z, c = abs, rx = 0, ry = 0) {
    // The vent slots repeat over a hundred times. Build their bevels only once.
    const key = [w, h, d, r, rx, ry].join('/');
    if (!this.boxes.has(key)) {
      const base = r ? new RoundedBoxGeometry(w, h, d, r <= 0.003 ? 1 : 2, r) : new T.BoxGeometry(w, h, d);
      if (rx) base.rotateX(rx);
      if (ry) base.rotateY(ry);
      this.boxes.set(key, base);
    }
    const geo = new T.BufferGeometry().copy(this.boxes.get(key));
    this.add(geo.translate(x, y, z), c);
  }
  cable(list, radius, color, segments = 96) {
    const curve = new T.CatmullRomCurve3(list.map((x) => new T.Vector3(...x)));
    this.add(new T.TubeGeometry(curve, segments, radius, 9, false), color);
  }
  mesh(tex) {
    const geometry = mergeGeometries(this.pieces);
    this.boxes.clear();
    for (const piece of this.pieces) piece.dispose();
    return new T.Mesh(geometry, plastic(tex));
  }
}

function housing(parts, group) {
  // Tapered rear shell, shell gasket, foot and the darker underside of the chin.
  parts.add(
    loft(
      [
        [2.31, 2.85, 0.06, -1.39, 0, 1.934, 0.74],
        [2.493, 2.987, 0.094, -1.34, 0, 1.934],
        [2.52, 3.006, 0.091, -1.31, 0, 1.934],
        [2.603, 3.055, 0.069, 0.914, 0, 1.949],
        [2.602, 3.052, 0.067, 0.939, 0, 1.949, 0.83],
        [2.59, 3.036, 0.066, 0.95, 0, 1.949, 0.5],
      ],
      back
    )
  );
  parts.box(2.34, 2.89, 0.08, 0.03, 0, 1.93, -1.37, back);
  parts.box(2.58, 3.0, 0.07, 0.023, 0, 1.95, 0.966, shadow);
  parts.box(2.51, 0.43, 2.59, 0.055, 0, 0.245, -0.065, 0xc9bba7);
  parts.box(2.45, 0.062, 2.5, 0.028, 0, 0.036, -0.056, 0x594d42);
  parts.box(2.55, 0.045, 2.55, 0.016, 0, 0.45, -0.033, 0x68594a);
  // The narrow top ridges and slotted ventilation channels on both sides.
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const y = 0.205 + j * 0.063;
      parts.box(0.006, 0.032, 1.94, 0, sign * 1.257, y, -0.096, 0x3c3430);
      parts.box(0.008, 0.009, 1.94, 0, sign * 1.257, y - 0.016, -0.096, 0xe0d3bd);
    }
    for (let i = 0; i < 30; i++) {
      const z = -1.192 + i * 0.058;
      const top = 3.437 + (z + 1.31) * 0.0177;
      const edge = 1.26 + (z + 1.31) * 0.0186;
      parts.box(0.489, 0.014, 0.034, 0.003, sign * 0.925, top, z, 0x4a4239, 0.018);
      parts.box(0.49, 0.008, 0.01, 0, sign * 0.926, top + 0.004, z + 0.018, 0xe0d2bd);
      if (i < 23) {
        parts.box(0.006, 0.19, 0.032, 0.003, sign * edge, top - 0.193, z, 0x423b35);
        parts.box(0.006, 0.19, 0.007, 0, sign * (edge + 0.0005), top - 0.193, z + 0.019, 0xe1d3bd);
      }
    }
    parts.box(0.561, 0.017, 0.031, 0.003, sign * 0.934, 3.475, 0.77, back);
  }
  parts.box(1.03, 0.013, 0.53, 0.006, 0, 3.453, -0.82, 0x352d25, 0.017);
  parts.box(1.08, 0.048, 0.115, 0.018, 0, 3.474, -0.545, back, 0.017);
  // The cast front is a single frame with actual holes. The surface behind
  // the glass is set well back from the lip of the surround.
  const plane = [2.54, 2.793, 0.043, 1.481, 0, 1.955];
  parts.add(
    loft(
      [
        [2.6, 3.036, 0.062, 0.959, 0, 1.954, 0.62],
        [2.652, 3.066, 0.074, 0.977, 0, 1.954, 1],
        [2.655, 3.066, 0.074, 0.999, 0, 1.954, 1],
        [2.655, 3.066, 0.074, 1.349, 0, 1.954, 1],
        [2.654, 3.063, 0.073, 1.38, 0, 1.954, 1],
        [2.65, 3.046, 0.07, 1.397, 0, 1.954, 1],
        [2.567, 2.837, 0.047, 1.473, 0, 1.955],
        [2.56, 2.819, 0.045, 1.479, 0, 1.955],
        plane,
      ],
      abs
    )
  );
  const outer = [2.319, 1.882, 0.051, 1.481, 0, 2.301];
  const slot = [1.132, 0.134, 0.033, 1.481, 0.525, 0.942];
  const badge = [0.215, 0.217, 0.012, 1.481, -0.967, 0.841];
  parts.add(flat(plane, [outer, slot, badge]), abs);
  parts.add(
    loft(
      [
        outer,
        [2.298, 1.86, 0.055, 1.477, 0, 2.301, 0.99],
        [2.28, 1.842, 0.068, 1.465, 0, 2.301, 0.97],
        [2.165, 1.697, 0.147, 1.332, 0, 2.301, 0.87],
        [2.16, 1.687, 0.153, 1.315, 0, 2.301, 0.74],
        [2.151, 1.68, 0.158, 1.266, 0, 2.301, 0.41],
        [2.132, 1.656, 0.17, 1.234, 0, 2.301, 0.14],
        [2.02, 1.542, 0.14, 1.225, 0, 2.301, 0.055],
      ],
      abs,
      12
    )
  );
  parts.add(
    loft(
      [
        slot,
        [1.098, 0.113, 0.029, 1.477, 0.525, 0.942, 0.88],
        [1.015, 0.066, 0.009, 1.442, 0.525, 0.942, 0.72],
        [1.008, 0.064, 0.008, 1.431, 0.525, 0.942, 0.24],
        [1.008, 0.064, 0.007, 1.26, 0.525, 0.942, 0.13],
      ],
      abs
    )
  );
  parts.box(1.048, 0.152, 0.017, 0.008, 0.525, 0.942, 1.254, 0x0d0b0a);
  // The eject pinhole sits outside the unobstructed drive opening.
  parts.add(
    new T.CylinderGeometry(0.013, 0.013, 0.006, 24).rotateX(PI / 2).translate(1.124, 0.911, 1.482),
    0x312e2b
  );
  parts.add(loft([badge, [0.207, 0.207, 0.014, 1.468, -0.967, 0.841, 0.47]], back));
  parts.box(0.202, 0.202, 0.017, 0.007, -0.967, 0.841, 1.47, 0xe0d3bf);
  const apple = makeArt(240, 256, (ctx) => {
    const logo = new Path2D(
      'M122 58C120 32 143 4 171 3C173 32 148 59 122 58 M209 85C193 65 168 57 146 65C131 70 123 77 106 70C72 54 46 65 29 86C-4 125 30 206 65 240C79 253 94 246 109 240C125 234 136 237 149 243C164 250 177 247 187 237C203 221 218 194 221 179C177 159 171 116 209 85Z'
    );
    ctx.clip(logo);
    ['#6ab446', '#ffbb23', '#ff7416', '#e73e3a', '#a44293', '#00a6de'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(0, i ? 91 + (i - 1) * 32 : 0, 240, i ? 32 : 91);
    });
  });
  group.add(print(0.138, 0.15, apple, -0.966, 0.844, 1.4798));
  const label = makeArt(768, 140, (c) => {
    c.fillStyle = '#423e39';
    c.font = '120px "Times New Roman",serif';
    c.fillText('Macintosh', 1, 106);
    c.font = '66px "Times New Roman",serif';
    c.fillText('Plus', 529, 105);
  });
  group.add(print(0.748, 0.116, label, -0.435, 0.83, 1.482));
  // Front keyboard jack and moulded plug.
  parts.box(0.34, 0.161, 0.021, 0.009, 0.857, 0.245, 1.235, 0x453b30);
  parts.box(0.22, 0.135, 0.083, 0.014, 0.846, 0.243, 1.254, 0x827362);
  parts.box(0.115, 0.105, 0.142, 0.009, 0.864, 0.245, 1.322, back);
  for (let j = 0; j < 4; j++) parts.box(0.114, 0.105, 0.009, 0, 0.864, 0.245, 1.333 + j * 0.017, 0x8f8171);
}

function keyboard(group) {
  const base = new Parts(),
    keys = new Parts(),
    legends = new Parts();
  const tilt = 0.11,
    spacing = 0.2;
  base.box(3.33, 0.136, 1.298, 0.032, 0, -0.047, 0, 0xb8a997);
  base.box(3.324, 0.024, 1.303, 0.011, 0, 0.013, 0, 0x594c43);
  base.box(3.352, 0.13, 1.332, 0.037, 0, 0.081, 0, abs);
  base.box(3.046, 0.031, 1.055, 0.014, 0, 0.15, -0.019, 0x756a59);
  base.box(2.979, 0.033, 1.022, 0.012, 0, 0.16, -0.019, 0x3f3830);
  const layout = [
    '§ 1 2 3 4 5 6 7 8 9 0 - = delete:1.5',
    'tab:1.5 Q W E R T Y U I O P [ ] |',
    'caps:1.75 A S D F G H J K L ; ’ return:1.75',
    'shift:2.25 Z X C V B N M , . / shift:2.25',
    'option:1.25 ⌘:1.25 _:9.5 ⌘:1.25 option:1.25',
  ];
  const stamps = [];
  layout.forEach((row, i) => {
    let x = -1.45;
    row.split(' ').forEach((item) => {
      const [legend, number = '1'] = item.split(':');
      const w = Number(number) * spacing,
        xc = x + w / 2,
        z = (i - 2) * spacing - 0.02;
      const top = 0.293 + Math.pow(i - 2.7, 2) * 0.0045;
      const special = legend.length > 1 || legend === '⌘';
      const sections = [
        [w - 0.002, 0.2, 0.012, 0.136, 0, 0, 0.38],
        [w - 0.004, 0.197, 0.014, 0.207, 0, 0, 0.7],
        [w - 0.035, 0.159, 0.018, top - 0.025, 0, 0, 0.96],
        [w - 0.043, 0.154, 0.02, top - 0.008, 0, 0, 1],
        [w - 0.053, 0.14, 0.022, top, 0, 0, 1],
        [w - 0.066, 0.127, 0.015, top + 0.002, 0, 0, 1],
      ];
      const body = special ? 0xc1b4a2 : legend === '_' ? 0xd1c2a8 : 0xe2d3be;
      keys.add(
        loft(sections, body, 4)
          .rotateX(-PI / 2)
          .translate(xc, 0, z)
      );
      keys.add(
        flat(sections.at(-1))
          .rotateX(-PI / 2)
          .translate(xc, 0, z),
        body
      );
      if (legend !== '_') {
        const j = stamps.length,
          col = j % 8,
          row = Math.floor(j / 8);
        const width = legend.length > 1 ? 0.17 : 0.095;
        const face = new T.PlaneGeometry(width, 0.0835);
        const uv = face.attributes.uv;
        for (let p = 0; p < uv.count; p++)
          uv.setXY(p, (col + uv.getX(p)) / 8, 1 - (row + 1 - uv.getY(p)) / 8);
        stamps.push([legend, col, row]);
        legends.add(face.rotateX(-PI / 2).translate(xc, top + 0.0029, z), 0xffffff);
      }
      x += w;
    });
  });
  const atlas = makeArt(1536, 768, (ctx) => {
    ctx.fillStyle = '#392f26';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const [letter, x, y] of stamps) {
      ctx.font = letter.length > 1 ? '500 46px Arial' : '600 55px Arial';
      ctx.save();
      ctx.translate(x * 192 + 96, y * 96 + 47);
      ctx.scale(letter.length > 1 ? 1 : 1.75, 1);
      ctx.fillText(letter, 0, 0, 185);
      ctx.restore();
    }
  });
  const keyboard = new T.Group();
  keyboard.add(base.mesh(), keys.mesh(), legends.mesh(atlas));
  keyboard.position.set(-0.09, 0.18, 2.65);
  keyboard.rotation.x = tilt;
  group.add(keyboard);
}

function accessories(parts) {
  const body = [
    [0.538, 0.785, 0.048, 0.017, 0, 0, 0.6],
    [0.578, 0.836, 0.056, 0.054],
    [0.58, 0.841, 0.057, 0.125],
    [0.56, 0.831, 0.053, 0.202],
    [0.509, 0.777, 0.045, 0.261],
    [0.471, 0.735, 0.036, 0.279],
  ];
  const mouse = (geo, c) =>
    parts.add(
      geo
        .rotateX(-PI / 2)
        .rotateY(-0.116)
        .translate(2.12, 0, 2.56),
      c
    );
  mouse(loft(body, abs));
  mouse(flat(body.at(-1)), abs);
  mouse(
    loft(
      [
        [0.581, 0.842, 0.058, 0.111, 0, 0, 0.55],
        [0.582, 0.844, 0.058, 0.122, 0, 0, 0.55],
      ],
      shadow
    )
  );
  parts.box(0.397, 0.025, 0.246, 0.012, 2.143, 0.277, 2.35, 0x4e453e, 0, -0.116);
  parts.box(0.369, 0.04, 0.219, 0.018, 2.143, 0.293, 2.35, 0xbaac99, 0, -0.116);
  const cord = [
    [2.16, 0.133, 2.15],
    [2.22, 0.086, 1.91],
    [2.47, 0.028, 1.53],
    [2.97, 0.025, 1.08],
    [3.04, 0.025, 0.55],
    [2.76, 0.025, 0.2],
    [1.88, 0.025, -0.14],
    [1.65, 0.03, -0.88],
    [1.41, 0.06, -1.43],
    [0.87, 0.22, -1.56],
    [0.73, 0.23, -1.32],
  ];
  parts.cable(cord, 0.024, 0xb9a994);
  parts.cable(
    cord.map(([x, y, z]) => [x, 0.001, z]),
    0.03,
    0x161212
  );
  const coil = [];
  for (let j = 0; j <= 168; j++) {
    const t = j / 168,
      phase = t * PI * 2 * 19;
    coil.push([
      0.864 - t * 0.29 + 0.058 * Math.sin(phase),
      0.205 - 0.025 * Math.sin(t * PI) + 0.055 * Math.cos(phase),
      1.43 + t * 0.59,
    ]);
  }
  parts.cable(coil, 0.017, back, 340);
}

export function buildMachine(display) {
  const group = new T.Group(),
    parts = new Parts();
  housing(parts, group);
  keyboard(group);
  accessories(parts);
  group.add(parts.mesh());
  // The electron-beam image lives on an actual doubly curved piece of glass.
  const geo = new T.PlaneGeometry(2.175, 1.702, 80, 64);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      x2 = x * x,
      y2 = y * y;
    p.setZ(i, 0.138 - 0.061 * x2 - 0.078 * y2 - 0.013 * x2 * x2 - 0.017 * y2 * y2);
  }
  geo.computeVertexNormals();
  const crt = new T.Mesh(geo, glassMaterial(display));
  crt.position.set(0, 2.301, 1.253);
  group.add(crt);
  return { group, crt };
}

export function floppyDisk() {
  const disk = new T.Group(),
    shell = new Parts();
  shell.box(0.933, 0.04, 0.958, 0.012, 0, 0, 0, 0x292724);
  shell.box(0.93, 0.007, 0.95, 0.003, 0, -0.007, 0, 0x50483a);
  shell.box(0.48, 0.043, 0.335, 0.009, 0.056, 0, -0.312, 0xc8c4bb);
  shell.box(0.14, 0.007, 0.266, 0.003, 0.182, 0.023, -0.331, 0x171718);
  shell.box(0.085, 0.005, 0.073, 0.001, 0.356, 0.021, 0.391, 0x121313);
  shell.box(0.085, 0.005, 0.073, 0.001, -0.356, 0.021, 0.391, 0x08090b);
  const art = makeArt(896, 512, (c) => {
    c.fillStyle = '#efdfbe';
    c.fillRect(0, 0, 896, 512);
    c.fillStyle = '#ed4c1a';
    c.fillRect(0, 0, 896, 104);
    c.fillStyle = '#191813';
    c.font = 'bold 51px monospace';
    c.fillText('DUSKRIVER', 38, 69);
    c.font = '42px monospace';
    c.fillText('HD', 784, 67);
    c.font = 'italic 120px Georgia';
    c.fillText('Portfolio', 35, 290);
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(40, 346);
    c.lineTo(846, 346);
    c.stroke();
    c.font = '34px monospace';
    c.fillText('TANG LEI     /     PERSONAL ARCHIVE', 40, 433);
  });
  disk.add(shell.mesh(), print(0.669, 0.441, art, 0, 0.0213, 0.126, -PI / 2));
  for (const part of disk.children) part.material.defines.FLOPPY = 1;
  return disk;
}
