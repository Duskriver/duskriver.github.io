import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { scenes, projects, repos, photos } from '../src/data.js';
import { cuts, end, helloAt, lens, restAt, signal } from '../src/direction.js';
import { flight, followPrint, photoSize, changeAt, shake, shakeDuration, photoTilt } from '../src/flight.js';

const url = (file) => new URL('../dist/' + file, import.meta.url);
const read = (file) => readFile(url(file), 'utf8');
const [html, css, offline] = await Promise.all(['index.html', 'style.css', 'offline.js'].map(read));
const values = (text, pattern) => Array.from(text.matchAll(pattern), (match) => match[1]);
const ids = values(html, /\sid="([^"]+)"/g);
assert.equal(new Set(ids).size, ids.length, 'Duplicate document ID');
for (const ref of values(html, /(?:href="#|aria-labelledby="|aria-controls=")([^"]+)"/g)) {
  assert(ids.includes(ref), 'Missing anchor or accessible label ' + ref);
}
assert.deepEqual(
  values(html, /<section\s[^>]*?id="([^"]+)"/g),
  scenes.map((s) => s.id)
);
assert.equal(scenes[0].at, 0);
assert.equal(scenes.at(-1).at, end);
for (const [i, scene] of scenes.entries()) {
  if (i) assert(scene.at > scenes[i - 1].at);
  for (const direction of [true, false]) assert.equal(restAt(scene.at, direction), scene.at);
}

const staticFiles = new Set([
  ...values(html, /(?:src|srcset|href|content)="((?:assets\/|fonts\/|style\.css|main\.js)[^"]*)"/g),
  ...values(css, /url\(["']?([^"')]+)["']?\)/g),
  'three-license.txt',
  'dsh-opencode-go-license.txt',
  'offline.js',
  'assets/night-data.js',
  'assets/night.webp',
  'assets/resume.webp',
]);
const embedded = JSON.parse(offline.trim().split('window.portfolioImages=')[1].slice(0, -1));
assert(html.includes('aria-controls="photo-view"') && html.includes('id="photo-open"'));
assert.equal(photos.length, 9);
for (const [i, path] of photos.entries()) {
  assert.equal(path, 'photos/' + (i + 1) + '.jpg');
  const file = 'assets/' + path;
  staticFiles.add(file);
  const jpeg = await readFile(url(file));
  assert.equal(jpeg.readUInt16BE(), 0xffd8);
  assert.equal(embedded[path], 'data:image/jpeg;base64,' + jpeg.toString('base64'), 'Rebuild ' + path);
}
assert.deepEqual(projects.map((p) => p.id), ['music', 'game', 'agent']);
assert.equal(cuts.length, scenes.length);
const agent = projects.find((p) => p.id === 'agent');
assert(Number.isSafeInteger(agent.stars) && agent.stars >= 0);
assert(html.includes('href="' + agent.url + '/stargazers"'));
for (const p of projects) {
  assert(html.includes('href="' + p.url + '"'));
  for (const [name, zh, en] of p.shots) {
    assert(zh && en);
    const file = 'assets/' + name + '.webp';
    staticFiles.add(file);
    assert.equal(
      embedded[name],
      'data:image/webp;base64,' + (await readFile(url(file))).toString('base64'),
      'Run npm run build to refresh ' + name
    );
  }
}
assert.deepEqual(
  repos.map((r) => r.name),
  ['nsh', 'mygo', 'EDReading', 'codex']
);
for (const repo of repos) {
  if (repo.mergedGroups) {
    const counts = repo.mergedGroups.map(([, count]) => count);
    assert(counts.every((n) => Number.isInteger(n) && n >= 0));
    const merged = counts.reduce((sum, n) => sum + n, 0);
    assert.equal(repo.summary, `${merged} merged PRs`);
    assert.equal(repo.links[1][0], `已合并 (${merged})`);
    assert.equal(repo.links[1][2], `Merged (${merged})`);
    const queries = repo.links.map(([, address]) => new URL(address).searchParams.get('q'));
    assert.deepEqual(queries, ['is:pr author:Duskriver', 'is:pr author:Duskriver is:merged']);
  } else {
    assert.equal(repo.notes.length, repo.links.length);
  }
  for (const [, address] of repo.related ? [...repo.links, repo.related] : repo.links) {
    const gh = new URL(address);
    assert.equal(gh.origin, 'https://github.com');
    assert(gh.pathname.startsWith('/' + repo.owner + '/' + (repo.slug || repo.name)));
  }
}
for (const file of [...staticFiles])
  if (file.endsWith('.woff2')) staticFiles.add(file.replace('.woff2', '-license.txt'));
for (const file of staticFiles) {
  const info = await stat(url(file));
  assert(info.isFile() && info.size > 0, 'Missing file ' + file);
}
const emails = values(html, /href="mailto:([^"]+)"/g);
assert(emails.length >= 2 && emails.every((addr) => addr === 'duskriverdev@gmail.com'));
assert(!/<(?:link|script|img|audio)\s[^>]*(?:src|href)="https?:/i.test(html));

// Keep the opening shot small and the original prints available offline.
const main = await read('main.js');
// r187 includes both WebGPU and WebGL 2 backends plus the TSL compiler.
const startupBytes = gzipSync(main).length;
assert(startupBytes < 310 * 1024, 'Keep large assets and duplicate renderers out of the startup bundle');
assert(!main.includes('THREE.WebGLRenderer:'), 'Do not bundle the legacy WebGL renderer');
assert(main.includes('WebGPURenderer') && main.includes('webgl2'));
console.log('Compressed startup bundle:', startupBytes, 'bytes');
assert(html.includes('aria-controls="resume-view"') && html.includes('id="resume-open"'));
const resume = await readFile(new URL('../src/resume.html', import.meta.url), 'utf8');
assert(!/<(?:script|button|nav)\b|contenteditable/i.test(resume), 'Keep the public résumé read-only');
assert(resume.includes('href="mailto:' + emails[0] + '"'));
assert(html.includes('href="assets/resume.pdf"'));
assert.equal((await readFile(url('assets/resume.pdf'))).subarray(0, 5).toString(), '%PDF-');
assert.equal(embedded.resume, 'data:image/webp;base64,' + (await readFile(url('assets/resume.webp'))).toString('base64'));
const previews = [...staticFiles].filter((path) => path.startsWith('assets/intro-'));
assert.equal(previews.length, 4);
for (const path of previews) assert((await stat(url(path))).size < 32 * 1024, path);
assert(!main.includes(embedded[photos[0]]));
const cover = await readFile(new URL('../src/night.webp', import.meta.url));
assert.deepEqual(await readFile(url('assets/night.webp')), cover);
assert.equal(embedded.night, 'data:image/webp;base64,' + cover.toString('base64'));
assert(!main.includes(embedded.night));

// The complete star field is deferred until the card is opened.
const payload = (await read('assets/night-data.js')).match(/^window\.duskriverNight="([\w+/]+=*)";\s*$/);
assert(payload);
assert.equal(Buffer.from(payload[1], 'base64').length, 304991 * 16);
assert(html.includes('aria-controls="night-view"') && html.includes('id="night-open"'));
for (const p of [0, 1]) {
  const pose = flight(p);
  for (const key of ['align', 'pan', 'focus', 'sweep']) assert.equal(pose[key], p);
  for (const key of ['dx', 'dy', 'pitch', 'yaw', 'roll', 'push']) assert(Math.abs(pose[key]) < 1e-9);
}
assert(flight(0.15).lift > 0.3 && flight(0.15).sweep < 0.05);
assert(flight(0.45).dy > 0.2 && flight(0.38).roll < 0 && flight(0.74).roll > 0);
for (let i = 1; i <= 600; i++) {
  const before = flight((i - 1) / 600),
    after = flight(i / 600);
  for (const key in after) assert(Math.abs(after[key] - before[key]) < 0.01);
}

// The two directions mirror one another. The visible face changes only
// while the paper is edge-on, and each stroke settles back at the origin.
for (const ms of [0, shakeDuration]) {
  const pose = shake(ms, 1);
  for (const key of ['x', 'y', 'roll', 'pitch', 'yaw', 'speed']) assert(Math.abs(pose[key]) < 1e-8);
  assert.equal(pose.scale, 1);
}
assert(Math.abs(Math.cos(shake(changeAt, 1).yaw)) < 1e-8);
assert(shake(112, 1).x < 0 && shake(240, 1).x > 0 && shake(400, 1).x < 0);
for (let ms = 0; ms <= shakeDuration; ms++) {
  const forward = shake(ms, 1),
    reverse = shake(ms, -1);
  assert(forward.scale > 0.7 && forward.scale <= 1);
  assert(forward.roll === -reverse.roll && forward.x === -reverse.x && forward.yaw === -reverse.yaw);
  assert(Math.cos(forward.yaw) >= -1e-8);
}

// Mouse movement tilts only the presented sheet. Return and the cut
// must both pass through the original pose, even at full deflection.
const mouse = { progress: 1, lookX: 1, lookY: -1, album: {} };
const tilt = photoTilt(mouse);
assert(tilt.yaw > 0 && tilt.yaw < 0.12 && tilt.pitch < 0 && tilt.pitch > -0.09);
for (const view of [
  { ...mouse, progress: 0 },
  { ...mouse, album: { shake: shake(changeAt, -1) } },
]) {
  const { yaw, pitch } = photoTilt(view);
  assert(yaw === 0 && pitch === 0);
}

// The three pen strokes precede the dot. Hold the finished word, fade, then replay.
assert.equal(helloAt(0, false).pen, 0);
for (const [i, ms] of [300, 1200, 2050].entries()) {
  const { pen, dot } = helloAt(ms, false);
  assert(pen > i && pen < i + 1);
  assert.equal(dot, 0);
}
const dot = helloAt(2400, false);
assert(dot.pen === 3 && dot.dot > 0 && dot.dot < 1);
const hold = helloAt(3000, false);
assert(hold.pen === 3 && hold.dot === 1 && hold.opacity === 1 && hold.wait > 0);
const fade = helloAt(3000 + hold.wait + 300, false);
assert(fade.opacity > 0 && fade.opacity < 1 && fade.wait === 0);
assert.deepEqual(helloAt(6100, false), helloAt(300, false));
assert.deepEqual(helloAt(300, true), helloAt(5450, true));
assert.equal(helloAt(300, true).dot, 1);

for (const cut of cuts) {
  assert.equal(signal(cut, false), 1);
  assert.equal(signal(cut, true), 0);
  for (const forward of [true, false]) {
    const at = restAt(cut, forward);
    assert(forward ? at > cut : at < cut);
    assert(signal(at, false) < 0.001);
    assert.equal(restAt(at, forward), at);
  }
}
const sizes = [
  320 / 568,
  390 / 844,
  0.68,
  3 / 4,
  1162 / 1315,
  581 / 631,
  1,
  820 / 720,
  4 / 3,
  16 / 10,
  16 / 9,
  21 / 9,
];
for (const aspect of sizes) {
  for (const ratio of [1080 / 1617, 4 / 3, 3 / 4, 1080 / 1814, 1024 / 1820]) {
    const { width, height, border } = photoSize(ratio, aspect);
    assert(Math.abs((width - 2 * border) / (1 - 2 * border) - ratio) < 1e-9);
    assert(width * height <= aspect * 0.901 && height <= 0.83);
  }
  const home = lens(0, aspect, aspect <= 1.08, 0, 0);
  assert(Math.abs(home.u - 0.5) < 0.02 && home.h * aspect >= 6.8, 'Frame the computer and desk at ' + aspect);
  for (const t of [0, 0.95, end]) {
    const base = lens(t, aspect, aspect <= 1.08, 0.4, -0.2);
    const shot = { ...base };
    const wall = { ...base };
    followPrint(wall, flight(0, true), 0, 0, true);
    assert.deepEqual(wall, base);
    followPrint(wall, flight(1, true), 0, 0, true);
    assert(wall.u === 0.5 && wall.v === 0.5 && wall.x < base.x && wall.y > base.y);
    const desk = { ...base };
    followPrint(desk, flight(0), 0, 0, false, true);
    assert.deepEqual(desk, base);
    followPrint(desk, flight(1), 0, 0, false, true);
    assert(desk.u === 0.5 && desk.v === 0.5 && desk.x < base.x && desk.y < base.y);
    followPrint(shot, flight(0), 1, -1);
    assert.deepEqual(shot, base);
    followPrint(shot, flight(1), 1, -1);
    assert(shot.u === 0.5 && shot.v === 0.5 && shot.h < base.h && shot.fov > base.fov);
  }
  let previous;
  for (let frame = 0; frame <= 2000; frame++) {
    const t = (frame * end) / 2000;
    const shot = lens(t, aspect, aspect <= 1.08, 0.45, -0.3);
    assert(Object.values(shot).every(Number.isFinite));
    assert(shot.h > 0 && shot.fov > 0 && shot.u > 0 && shot.u < 1 && shot.v > 0 && shot.v < 1);
    if (previous) {
      assert(Math.abs(shot.az - previous.az) < 1.1);
      assert(Math.abs(shot.h - previous.h) < 0.16);
      assert(Math.abs(shot.u - previous.u) < 0.01);
    }
    previous = shot;
  }
}
console.log(
  'Verified ' +
    staticFiles.size +
    ' local assets, ' +
    scenes.length +
    ' chapters, 3 project galleries, 9 wall photos, 4 repositories, handwriting, the star field, card flight, photo shake and camera continuity at ' +
    sizes.length +
    ' aspect ratios.'
);
