import { offline } from './images.js';
import { projects, repos } from './data.js';

const W = 1440,
  H = 1080;
function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
const happyMac = [
  '  1111111111111111  ',
  '  1              1  ',
  '  1 111111111111 1  ',
  '  1 1          1 1  ',
  '  1 1  1    1  1 1  ',
  '  1 1  1    1  1 1  ',
  '  1 1          1 1  ',
  '  1 1  1    1  1 1  ',
  '  1 1   1111   1 1  ',
  '  1 111111111111 1  ',
  '  1              1  ',
  '  1 11     11111 1  ',
  '  1              1  ',
  '  1111111111111111  ',
  '   1            1   ',
  '   11111111111111   ',
];
function pixels(c, glyph, cx, cy, step, ink) {
  glyph.forEach((row, r) =>
    [...row].forEach((v, i) => {
      if (v === '1')
        rect(
          c,
          cx + (i - row.length / 2) * step,
          cy + (r - glyph.length / 2) * step,
          step + 0.25,
          step + 0.25,
          ink
        );
    })
  );
}

// Measure the three pen strokes once. Dashing a single multi-part path
// would start writing all three strokes at the same time.
const strokes = [
  'M8 158 C71 133 145 52 119 24 C93 -4 48 115 32 214 C42 178 97 97 120 125 C137 145 90 201 120 211 C145 221 181 173 191 151',
  'M166 179 C233 165 245 115 213 118 C167 120 136 216 196 216 C262 216 373 35 331 18 C298 3 233 216 288 216 C351 217 463 30 423 18 C384 4 330 216 384 216 C412 216 436 179 461 144',
  'M504 123 C459 107 423 211 471 214 C515 218 546 119 505 119 C482 119 511 173 559 144',
].map((d, i, paths) => {
  const curve = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  curve.setAttribute('d', d);
  // Paint completed strokes together so their joins fade at the same brightness.
  const complete = new Path2D(paths.slice(0, i + 1).join(' '));
  return { path: new Path2D(d), curve, length: curve.getTotalLength(), complete };
});

function hello(c, { pen, dot, opacity }) {
  const scale = c.canvas.width / W;
  c.save();
  c.globalAlpha = opacity;
  c.translate(710, 552);
  c.rotate(-0.066);
  c.scale(1.62, 1.62);
  c.translate(-311, -127);
  c.strokeStyle = c.fillStyle = '#fffbed';
  c.lineWidth = 16.5;
  c.lineCap = c.lineJoin = 'round';
  c.shadowColor = 'rgba(240,255,239,.65)';
  c.shadowBlur = 18 * scale;
  const done = Math.floor(pen);
  if (done) c.stroke(strokes[done - 1].complete);
  if (pen > done) {
    const { path, curve, length } = strokes[done];
    const distance = (pen - done) * length;
    c.setLineDash([distance, length]);
    c.stroke(path);
    // A small, brighter spot travels with the tip of the pen.
    const tip = curve.getPointAtLength(distance);
    c.shadowColor = '#fff6dc';
    c.shadowBlur = 30 * scale;
    c.beginPath();
    c.arc(tip.x, tip.y, 8.5, 0, Math.PI * 2);
    c.fill();
  }
  if (dot > 0) {
    c.beginPath();
    c.arc(563, 212, 13 * dot, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}
function align(c, value, x, y, size, options = {}) {
  c.textAlign = options.align || 'left';
  c.textBaseline = 'middle';
  c.font = (options.weight || '500') + ' ' + size + 'px ' + (options.font || 'Outfit, Arial, sans-serif');
  c.fillStyle = options.color || '#11110f';
  c.fillText(value, x, y);
}
function desktop(c, title) {
  const paper = '#efede4',
    ink = '#141311';
  rect(c, 0, 0, W, H, paper);
  c.fillStyle = '#46433f';
  const tile = document.createElement('canvas');
  tile.width = tile.height = 8;
  const t = tile.getContext('2d');
  rect(t, 0, 0, 4, 4, ink);
  rect(t, 4, 4, 4, 4, ink);
  c.fillStyle = c.createPattern(tile, 'repeat');
  c.fillRect(0, 0, W, H);
  rect(c, 0, 0, W, 94, ink);
  rect(c, 0, 0, W, 88, paper);
  pixels(c, happyMac, 113, 48, 4, ink);
  align(c, 'File     Edit     View     Special', 193, 49, 46, { weight: '600' });
  align(c, 'duskriver', 1340, 49, 45, { align: 'right', weight: '600' });
  rect(c, 74, 129, 1320, 891, ink);
  rect(c, 60, 116, 1320, 891, ink);
  rect(c, 67, 123, 1306, 877, paper);
  for (let line = 0; line < 6; line++) rect(c, 150, 134 + 10 * line, 1200, 4, ink);
  rect(c, 86, 136, 48, 47, ink);
  rect(c, 92, 142, 36, 35, paper);
  c.font = '600 44px Outfit,Arial,sans-serif';
  const tw = c.measureText(title).width;
  rect(c, 720 - tw / 2 - 22, 125, tw + 44, 66, paper);
  align(c, title, 720, 158, 44, { align: 'center', weight: '600' });
  rect(c, 62, 195, 1315, 6, ink);
}
function showImage(c, image, title, agentFrame) {
  desktop(c, title);
  rect(c, 68, 201, 1304, 799, '#0b0c0c');
  if (image?.naturalWidth && agentFrame !== undefined) {
    // Frame the dashboard or usage chart on the CRT. The gallery shows the full page.
    const w = image.naturalWidth, h = w * 799 / 1304;
    const y = agentFrame === 1 ? (image.naturalHeight - h) * 0.23 : 0;
    c.drawImage(image, 0, y, w, h, 68, 201, 1304, 799);
  } else if (image?.naturalWidth) c.drawImage(image, 68, 201, 1304, 799);
  else pixels(c, happyMac, 720, 600, 12, '#f9f4de');
}
function repoView(c, idx) {
  const r = repos[idx];
  desktop(c, 'Open Source');
  const project = r.owner + ' / ' + (r.slug || r.name);
  const right = { font: 'Mono,monospace', align: 'right' };
  align(c, project, 130, 320, 69, { weight: '600' });
  if (r.summary) align(c, r.summary, 1290, 320, 40, right);
  rect(c, 130, 386, 1180, 5, '#211f1c');
  const rows = r.mergedGroups
    ? r.mergedGroups.map(([area, count]) => [area, count + (count === 1 ? ' PR' : ' PRs')])
    : r.notes.map((text, i) => [text, r.links[i][0]]);
  rows.forEach(([text, label], i) => {
    const y = 607 + (i - (rows.length - 1) / 2) * Math.min(178, 420 / rows.length);
    rect(c, 129, y - 30, 78, 56, '#22201e');
    rect(c, 129, y - 44, 35, 16, '#22201e');
    rect(c, 135, y - 24, 66, 44, '#e8e5dc');
    align(c, text, 250, y, 54);
    align(c, label, 1290, y, 38, right);
  });
  rect(c, 130, 823, 1180, 4, '#211f1c');
  align(c, 'github.com / ' + project, 130, 902, 41, { font: 'Mono,monospace' });
  if (r.author) align(c, '@' + r.author, 1290, 902, 38, right);
}
function outro(c) {
  const mail = [
    '1111111111111111111',
    '1100000000000000011',
    '1010000000000000101',
    '1001000000000001001',
    '1000100000000010001',
    '1000010000000100001',
    '1000001000001000001',
    '1000000111110000001',
    '1000000000000000001',
    '1000000000000000001',
    '1000000000000000001',
    '1000000000000000001',
    '1111111111111111111',
  ];
  c.save();
  c.shadowColor = 'rgba(255,237,204,.54)';
  c.shadowBlur = 14;
  pixels(c, mail, 720, 470, 18, '#fff3da');
  align(c, 'Say hello.', 720, 747, 105, {
    align: 'center',
    color: '#fff5e3',
    font: '"Times New Roman",serif',
    weight: '400',
  });
  c.restore();
}

function surface(scale) {
  const canvas = document.createElement('canvas');
  canvas.width = W * scale;
  canvas.height = H * scale;
  const c = canvas.getContext('2d', { alpha: false });
  c.scale(scale, scale);
  return c;
}

export function makeDisplay(onChange, compactWriting = false) {
  const screen = surface(1);
  // Only handwriting is uploaded every frame. Use a separate smaller texture
  // for that animation, retaining full resolution for the close-up artwork.
  const writing = compactWriting ? surface(0.5) : screen;
  const images = {};
  const retryAt = {};
  let last = '';
  function invalidate() {
    last = '';
    onChange();
  }
  function load(key, priority) {
    if (images[key] || retryAt[key] > performance.now()) return;
    const img = new Image();
    images[key] = img;
    img.fetchPriority = priority;
    img.decoding = 'async';
    img.onload = invalidate;
    img.onerror = () => {
      retryAt[key] = performance.now() + 5000;
      delete images[key];
    };
    offline.then((sources) => {
      img.src = sources?.[key] || 'assets/' + key + '.webp';
    });
  }
  document.fonts.ready.then(invalidate);
  function draw({ mode, frame, repo, language, greeting, t }) {
    // Start downloading during the approach, before the CRT switches modes.
    if (t > 0.05 && (mode === 'hello' || mode === 'boot')) load(projects[0].shots[0][0], 'high');
    if (mode === 'music' && t > 3.1) load(projects[1].shots[0][0], 'low');
    if (mode === 'source' && t > 7.1) load(projects[2].shots[0][0], 'low');
    const id = greeting
      ? [mode, greeting.pen, greeting.dot, greeting.opacity].join('|')
      : [mode, frame, repo, language].join('|');
    if (id === last) return false;
    last = id;
    const c = mode === 'hello' ? writing : screen;
    rect(c, 0, 0, W, H, '#000');
    if (mode === 'hello') hello(c, greeting);
    if (mode === 'boot') pixels(c, happyMac, 720, 540, 22, '#f9f4de');
    const project = projects.find((p) => p.id === mode);
    if (project) {
      const key = project.shots[frame][0];
      load(key, 'high');
      for (const [other] of project.shots) load(other, 'low');
      showImage(c, images[key], project.name[1], mode === 'agent' ? frame : undefined);
    }
    if (mode === 'source') repoView(c, repo);
    if (mode === 'about') outro(c);
    return true;
  }
  return { canvas: screen.canvas, writing: writing.canvas, draw };
}
