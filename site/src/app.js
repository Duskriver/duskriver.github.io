import { createScene } from './scene.js';
import { clamp, mix, ease, end, cuts, restAt, helloAt } from './direction.js';
import { projects, repos, scenes } from './data.js';
import { makeDisplay } from './display.js';
import { flatResume, fullResume, thumbnail } from './resume.js';
import { cardViewer } from './card-view.js';
import { albumViewer } from './album.js';
import { chimes } from './chimes.js';
import { flatPhoto } from './photo.js';
import { poster, fullPoster } from './card.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
let world = $('#world');
const stage = $('#stage'),
  modal = $('dialog'),
  player = $('audio');
let opening = $('.opening');
const portrait = matchMedia('(max-aspect-ratio:1.08)');
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
function freeze() {
  interrupt();
  moveScroll(t);
}
const effectsButton = $('#photo-view .sound');
const musicButton = $('footer .sound');
let effects = true;
const play = chimes(() => (effects ? audioContext : null));
const album = albumViewer(update, play);
const viewer = cardViewer('night', reduce, (open) => scene?.prepareCard?.(open), freeze, update);
const wall = cardViewer('photo', reduce, album.prepare, freeze, update, album);
const resume = cardViewer('resume', reduce, () => scene?.prepareResume(), freeze, update);
const viewing = () => viewer.active || wall.active || resume.active;
const panelElements = $$('.panel');
const translations = $$('[data-en]').map((el) => [el, el.textContent.trim(), el.dataset.en]);
const labels = $$('[data-label]').map((el) => [el, el.getAttribute('aria-label'), el.dataset.label]);
let language = 0;
let scene,
  raf,
  target = 0,
  t = 0,
  x = 0,
  y = 0,
  px = 0,
  py = 0,
  prev = 0,
  tween,
  settle;
let active = -1,
  mode = 'hello',
  repo = 0,
  manualShot = null,
  shot = 0,
  dialogProject,
  notice;
let audioContext,
  introStart,
  helloStart,
  helloTimer,
  manualRepo = null;
const tr = (zh, en) => (language ? en : zh);
const name = (i) => scenes[i].name[language];
const scrollLength = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
const scrollTime = () => clamp(scrollY / scrollLength()) * end;
const closest = (T) =>
  scenes.reduce((best, s, i) => (Math.abs(T - s.at) < Math.abs(T - scenes[best].at) ? i : best), 0);

function message(text) {
  const toast = $('.toast');
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(notice);
  notice = setTimeout(() => toast.classList.remove('show'), 2000);
}
function button(root, text, action) {
  const el = document.createElement('button');
  el.type = 'button';
  el.textContent = text;
  el.addEventListener('click', action);
  root.append(el);
  return el;
}
function select(root, n) {
  $$('button', root).forEach((el, i) => el.setAttribute('aria-pressed', String(i === n)));
}

const chapterButtons = scenes.map((s, i) => button($('.chapters'), '', () => seek(i)));
const agentStars = projects.find((p) => p.id === 'agent').stars;
$('#agent .stars span').textContent = agentStars;
function setLang(n) {
  language = n;
  document.documentElement.lang = tr('zh-CN', 'en');
  document.title = tr('duskriver — 唐磊', 'duskriver — Tang Lei');
  $('.language').textContent = tr('EN', '中');
  $('.language').setAttribute('aria-label', tr('Switch to English', '切换到中文'));
  $('#agent .stars').setAttribute('aria-label', tr(`GitHub 上有 ${agentStars} 颗星`, `${agentStars} GitHub stars`));
  for (const [el, zh, en] of translations) el.textContent = tr(zh, en);
  for (const [el, zh, en] of labels) el.setAttribute('aria-label', tr(zh, en));
  for (const [i, b] of chapterButtons.entries()) b.setAttribute('aria-label', name(i));
  for (const p of projects) fillShots($('#' + p.id + ' .shots'), p);
  updateRepo(repo);
  updateSound();
  active = -1;
  update();
}
$('.language').addEventListener('click', () => {
  setLang(1 - language);
  try {
    localStorage.setItem('duskriver.lang', tr('zh-CN', 'en'));
  } catch {}
});
function updateRepo(n) {
  repo = n;
  select($('.repos'), n);
  const r = repos[repo];
  $('#source .desc').textContent = r.description[language];
  const links = $('#source .actions');
  links.replaceChildren();
  for (const [caption, url, en = caption] of r.related ? [...r.links, r.related] : r.links) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = tr(caption, en);
    links.append(a);
  }
  update();
}
function chooseRepo(i) {
  manualRepo = i;
  updateRepo(i);
}
repos.forEach((r, i) => button($('.repos'), r.name, () => chooseRepo(i)));

function fillShots(root, project) {
  root.replaceChildren();
  project.shots.forEach((row, i) =>
    button(root, row[1 + language], () => {
      manualShot = shot = i;
      select($('#' + project.id + ' .shots'), i);
      if (modal.open) showSlide();
      update();
    })
  );
  select(root, shot);
}
function showSlide() {
  const [file, zh, en] = dialogProject.shots[shot];
  const image = $('img', modal);
  modal.dataset.project = dialogProject.id;
  $('.shot-frame', modal).scrollTop = 0;
  $('#shot-title').textContent = dialogProject.name[language];
  image.src = 'assets/' + file + '.webp';
  image.alt = dialogProject.name[language] + ' · ' + tr(zh, en);
  select($('.shots', modal), shot);
}
function inspect(project) {
  interrupt();
  moveScroll(t);
  dialogProject = project;
  fillShots($('.shots', modal), project);
  showSlide();
  modal.showModal();
}
for (const p of projects) $('#' + p.id + ' .preview').addEventListener('click', () => inspect(p));
$('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

$('.copy').addEventListener('click', async () => {
  const email = 'duskriverdev@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    $('.copy use').setAttribute('href', '#check');
    setTimeout(() => $('.copy use').setAttribute('href', '#copy'), 1800);
    message(tr('已复制邮箱', 'Email copied'));
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.email a'));
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message(tr('已选中邮箱，请手动复制', 'Email selected. Copy it to continue.'));
  }
});

function updateSound() {
  musicButton.setAttribute('aria-pressed', String(!player.paused));
  $('.audio-label', musicButton).textContent = player.paused
    ? tr('音乐 关', 'Music off')
    : tr('音乐 开', 'Music on');
  effectsButton.setAttribute('aria-pressed', String(effects));
  $('.audio-label', effectsButton).textContent = effects
    ? tr('音效 开', 'Effects on')
    : tr('音效 关', 'Effects off');
}
function unlockAudio() {
  if (!window.AudioContext) return;
  try {
    audioContext ||= new AudioContext();
    audioContext.resume().catch(() => {});
  } catch {}
}
// Unlock during the gesture. A slow photo download may delay the actual cue.
$('#photo-open').addEventListener(
  'click',
  () => {
    if (effects) unlockAudio();
  },
  { capture: true }
);
effectsButton.addEventListener('click', () => {
  effects = !effects;
  if (effects) unlockAudio();
  else play('mute');
  updateSound();
});
player.volume = 0.35;
musicButton.addEventListener('click', async () => {
  if (!player.paused) {
    player.pause();
    return;
  }
  try {
    unlockAudio();
    await player.play();
  } catch {
    message(tr('音频无法播放', 'Audio unavailable'));
  }
  updateSound();
});
player.addEventListener('playing', updateSound);
player.addEventListener('pause', updateSound);
function foley() {
  if (player.paused || !audioContext) return;
  // A short two-part latch and a soft triad on boot.
  const a = audioContext;
  const at = a.currentTime;
  for (const [i, f] of [112, 68, 261.63, 329.63, 392].entries()) {
    const tone = a.createOscillator(),
      gain = a.createGain();
    const start = at + [0, 0.048, 0.1, 0.12, 0.13][i];
    tone.type = i < 2 ? 'triangle' : 'sine';
    tone.frequency.value = f;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(i < 2 ? 0.16 : 0.045, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + (i < 2 ? 0.083 : 1.3));
    tone.connect(gain);
    gain.connect(a.destination);
    tone.start(start);
    tone.stop(start + 1.35);
  }
}

function currentScene(time) {
  if (time < cuts[0]) return 'hello';
  if (time < cuts[1]) return 'boot';
  if (time < cuts[2]) return 'music';
  if (time < cuts[3]) return 'game';
  if (time < cuts[4]) return 'source';
  if (time < cuts[5]) return 'agent';
  return 'about';
}

let lastPanelTime, lastPanelProgress;
function showPanels(time, card) {
  // Writing and pointer movement do not change the chapter controls.
  if (active !== -1 && lastPanelTime === time && lastPanelProgress === card.progress) return;
  lastPanelTime = time;
  lastPanelProgress = card.progress;
  if (time > 0 && !stage.classList.contains('exploring')) stage.classList.add('exploring');
  const opacity = [
    ease(0.58, 0.13, time),
    ease(2.19, 2.48, time) * ease(3.65, 3.46, time),
    ease(4.17, 4.39, time) * ease(5.78, 5.59, time),
    ease(6.21, 6.48, time) * ease(7.82, 7.57, time),
    ease(8.2, 8.46, time) * ease(9.82, 9.57, time),
    ease(10.02, 10.58, time),
  ];
  for (let i = 0; i < opacity.length; i++) {
    const el = panelElements[i],
      a = opacity[i] * ease(0.245, 0.025, card.progress);
    el.style.opacity = a;
    el.style.setProperty('--dy', (1 - a) * (time < scenes[i].at ? 25 : -25) + 'px');
    el.inert = a < 0.35;
  }
  stage.style.setProperty('--right', Math.max(opacity[1], opacity[3], opacity[5]));
  stage.style.setProperty('--left', Math.max(opacity[2], opacity[4]));
  stage.style.setProperty('--transition', 1 - Math.max(...opacity));
  const index = time < 0.73 ? 0 : Math.max(1, scenes.findIndex((s) => s.id === mode));
  if (index !== active) {
    active = index;
    for (const [i, b] of chapterButtons.entries()) {
      if (i === active) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    }
    const prompt = $('.continue span');
    prompt.textContent =
      active === scenes.length - 1
        ? tr('回到开头', 'Back to start')
        : active === 0
          ? portrait.matches
            ? tr('上滑探索', 'Swipe up')
            : tr('滚动探索', 'Scroll to explore')
          : tr('继续探索', 'Continue');
  }
  for (const [i, b] of chapterButtons.entries()) {
    const start = i === 1 ? 0.73 : cuts[i];
    const next = cuts[i + 1] ?? end;
    const fraction = i === 0 ? 1 : clamp((time - start) / (next - start));
    b.style.setProperty('--part', 100 * fraction + '%');
  }
}

function update() {
  clearTimeout(helloTimer);
  if (!raf) raf = requestAnimationFrame(run);
}
function run(now) {
  raf = null;
  if (!scene) return;
  const elapsed = now - prev;
  const dt = Math.min(0.05, elapsed / 1000 || 0.016);
  prev = now;
  const old = t;
  if (tween) {
    const p = clamp((now - tween.start) / tween.duration);
    t = mix(tween.from, tween.to, p * p * (3 - 2 * p));
    moveScroll(t);
    if (p >= 1) tween = null;
  } else if (reduce.matches) t = target;
  else {
    const step = (target - t) * (1 - Math.exp(-dt * 11.7));
    t += Math.max(-4.9 * dt, Math.min(4.9 * dt, step));
    if (Math.abs(target - t) < 0.0003) t = target;
  }
  px = mix(px, x, 1 - Math.exp(-dt * 5));
  py = mix(py, y, 1 - Math.exp(-dt * 5));
  if (old < 1.51 && t >= 1.51) foley();
  const time = reduce.matches ? scenes[closest(t)].at : t;
  const deskVisible = world.hidden ? time < 0.36 : time < 1.15 || time > 10.38;
  const available = deskVisible && !modal.open && !viewing();
  const card = viewer.frame(now, dt, available || viewer.active);
  const photo = wall.frame(now, dt, available || wall.active);
  const paper = resume.frame(now, dt, available || resume.active);
  const previousMode = mode;
  mode = currentScene(time);
  if (mode !== previousMode) manualShot = null;
  let auto = 0;
  if (mode === 'music') auto = Number(time > 3.02);
  if (mode === 'game') auto = time > 5.39 ? 2 : Number(time > 5.02);
  if (mode === 'agent') auto = time > 9.32 ? 2 : Number(time > 8.99);
  if (mode === 'source') {
    const selected = manualRepo ?? [6.97, 7.18, 7.41].filter((at) => time > at).length;
    if (selected !== repo) updateRepo(selected);
  }
  const frame = manualShot ?? auto;
  if (shot !== frame || mode !== previousMode) {
    shot = frame;
    if (projects.some((p) => p.id === mode)) select($('#' + mode + ' .shots'), shot);
  }
  showPanels(time, wall.active ? photo : resume.active ? paper : card);
  introStart ??= now;
  const intro = reduce.matches ? 0 : Math.pow(1 - clamp((now - introStart) / 1600), 3) * ease(0.48, 0, time);
  let greeting;
  if (mode === 'hello') {
    if (helloStart === undefined) helloStart = now;
    else if (viewing()) helloStart += elapsed;
    greeting = helloAt(Math.max(0, now - helloStart), reduce.matches);
  } else helloStart = undefined;
  const livePrint = scene.render({
    available,
    card,
    photo,
    paper,
    mode,
    greeting,
    frame,
    repo,
    language,
    t: time,
    px,
    py,
    portrait: portrait.matches,
    reduced: reduce.matches,
    intro,
  });
  if (opening) {
    const still = opening;
    opening = null;
    if (reduce.matches || time || world.hidden || !still.querySelector('img').naturalWidth) still.remove();
    else {
      still.style.opacity = 0;
      setTimeout(() => still.remove(), 200);
    }
  }
  if (
    card.animating ||
    photo.animating ||
    paper.animating ||
    tween ||
    intro > 0 ||
    Math.abs(target - t) > 0.00001 ||
    Math.abs(px - x) + Math.abs(py - y) > 0.001
  )
    update();
  // The stars can run at a lower cadence while the card is still. Pointer
  // input interrupts this timer and returns to the display's native refresh.
  else if (card.playing && livePrint) helloTimer = setTimeout(update, 22);
  else if (greeting && !reduce.matches && !viewing()) {
    // Leave the completed word on the CRT without re-rendering the entire scene.
    if (greeting.wait) helloTimer = setTimeout(update, greeting.wait);
    else update();
  }
}

function moveScroll(time) {
  scrollTo({ top: (time / end) * scrollLength(), behavior: 'instant' });
  target = scrollTime();
}
function travelTo(destination, duration) {
  clearTimeout(settle);
  manualRepo = manualShot = null;
  if (reduce.matches || Math.abs(t - destination) < 0.01) {
    tween = null;
    moveScroll(destination);
  } else tween = { from: t, to: destination, start: performance.now(), duration };
  update();
}
function seek(i) {
  const choice = scenes[i];
  travelTo(choice.at, Math.min(2600, 590 + 375 * Math.abs(t - choice.at)));
  history.replaceState(null, '', '#' + choice.id);
}
for (const a of $$('a[href^="#"]')) {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    seek(scenes.findIndex((s) => '#' + s.id === a.hash));
  });
}
function next() {
  if (mode === 'hello' || mode === 'boot') seek(1);
  else seek((active + 1) % scenes.length);
}
$('.continue').addEventListener('click', next);

window.addEventListener('keydown', (event) => {
  if (viewing() || event.metaKey || event.ctrlKey || event.altKey) return;
  if (modal.open) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const count = dialogProject.shots.length;
      manualShot = shot = (shot + count + (event.key === 'ArrowRight' ? 1 : -1)) % count;
      showSlide();
      select($('#' + dialogProject.id + ' .shots'), shot);
      update();
    }
    return;
  }
  if (['ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    const i = tween ? closest(tween.to) : mode === 'hello' || mode === 'boot' ? 0 : active;
    if (event.key === 'Home') seek(0);
    else if (event.key === 'End') seek(scenes.length - 1);
    else if (event.key === 'ArrowLeft' || event.key === 'PageUp') seek(Math.max(0, i - 1));
    else seek(Math.min(scenes.length - 1, i + 1));
  }
});

function interrupt() {
  tween = null;
  clearTimeout(settle);
}
window.addEventListener('wheel', interrupt, { passive: true });
window.addEventListener('touchstart', interrupt, { passive: true });
window.addEventListener(
  'scroll',
  () => {
    const dest = scrollTime();
    if (Math.abs(target - dest) < 0.00001) return;
    const forward = dest > target;
    interrupt();
    if (Math.abs(dest - target) > 0.002) manualRepo = manualShot = null;
    target = dest;
    // The wheel stays native. Finish a dissolve only when the wheel is at rest.
    settle = setTimeout(() => {
      if (modal.open || viewing()) return;
      const rest = reduce.matches ? target : restAt(target, forward);
      if (rest !== target) travelTo(rest, 300 + 340 * Math.abs(rest - t));
      if (location.hash) history.replaceState(null, '', '#' + scenes[closest(rest)].id);
    }, 500);
    update();
  },
  { passive: true }
);
window.addEventListener('resize', () => {
  active = -1;
  moveScroll(target);
  update();
});
reduce.addEventListener('change', () => {
  interrupt();
  helloStart = undefined;
  x = y = px = py = 0;
  update();
});
window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || modal.open || viewing()) return;
  if (!reduce.matches) {
    x = (event.clientX / innerWidth - 0.5) * 2;
    y = (event.clientY / innerHeight - 0.5) * 2;
    update();
  }
  if (scene && event.target === world)
    world.style.cursor = scene.onScreen(event.clientX, event.clientY) ? 'pointer' : 'default';
});
document.documentElement.addEventListener('pointerleave', () => {
  x = y = 0;
  update();
});
function activateScreen() {
  const project = projects.find((p) => p.id === mode);
  if (project) inspect(project);
  else if (mode === 'source') chooseRepo((repo + 1) % repos.length);
  else if (mode === 'about') $('.email a').click();
  else seek(1);
}
stage.addEventListener('click', (e) => {
  if (scene && e.target === world && scene.onScreen(e.clientX, e.clientY)) activateScreen();
});

function useFallback() {
  world.hidden = true;
  world.dataset.backend = '2d';
  const open = $('#night-open');
  open.style.backgroundImage = 'url(' + poster + ')';
  open.addEventListener('click', () => {
    fullPoster().then((src) => {
      open.style.backgroundImage = 'url(' + src + '), url(' + poster + ')';
    });
  }, { once: true });
  const paper = $('#resume-open');
  paper.style.backgroundImage = 'url(' + thumbnail + ')';
  const handheld = $('#ame-open');
  handheld.removeAttribute('style');
  const flat = $('.fallback');
  flat.hidden = false;
  const display = makeDisplay(update);
  $('.display').replaceChildren(display.canvas);
  flat.onclick = activateScreen;
  scene = {
    prepareResume() {
      fullResume().then((src) => {
        paper.style.backgroundImage = 'url(' + src + '), url(' + thumbnail + ')';
      });
    },
    render(state) {
      handheld.hidden = !state.available;
      flat.dataset.mode = state.mode;
      display.draw(state);
      const { motion, lookX, lookY, zoom, updateBounds } = state.card;
      const size = mix(
        Math.min(innerWidth * 0.19, innerHeight * 0.18),
        Math.min(innerWidth * 0.76, innerHeight * 0.61),
        motion.sweep
      );
      const x = innerWidth * mix(0.76, 0.5, motion.sweep);
      const y = innerHeight * mix(0.67, 0.5, motion.sweep) - innerHeight * 0.5 * motion.dy;
      const left = x - size / 2,
        top = y - size * 0.69;
      if (state.card.available) updateBounds(left, top, x + size / 2, y + size * 0.69);
      open.style.width = size + 'px';
      open.style.height = size * 1.38 + 'px';
      open.style.transform = `translate3d(${left}px,${top}px,0) perspective(900px) rotateY(${lookX * 12}deg) rotateX(${-lookY * 9}deg) rotate(${motion.roll * 57}deg)`;
      open.style.backgroundSize = zoom * 100 + '% ' + zoom * 100 + '%';
      flatPhoto($('#photo-open'), state.photo);
      flatResume(paper, state.paper);
      const focus = Math.max(state.photo.motion.focus, state.paper.motion.focus, motion.focus);
      flat.style.filter = `blur(${focus * 12}px) brightness(${1 - focus * 0.53})`;
    },
    onScreen: () => false,
  };
  update();
}
// WebGPURenderer negotiates WebGPU → WebGL 2 during init. A lost GPU
// device needs a fresh canvas because the original context type is fixed.
async function startScene(forceWebGL = false) {
  const canvas = world;
  try {
    const next = await createScene(canvas, update, (gpu) => {
      if (canvas !== world) return;
      if (!gpu) return useFallback();
      scene = null;
      world = canvas.cloneNode(false);
      canvas.replaceWith(world);
      startScene(true);
    }, forceWebGL);
    if (canvas !== world) return;
    scene = next;
    if (viewer.active) scene.prepareCard(true);
    if (resume.active) scene.prepareResume();
    update();
  } catch (error) {
    console.warn('Displaying the flat portfolio:', error);
    useFallback();
  }
}
startScene();
const initial = scenes.find((s) => location.hash === '#' + s.id);
window.addEventListener('hashchange', () => {
  const i = scenes.findIndex((s) => location.hash === '#' + s.id);
  seek(i < 0 ? 0 : i);
});
if (initial) scrollTo(0, (scrollLength() * initial.at) / end);
t = target = scrollTime();
let lang = 0;
try {
  lang = Number(localStorage.getItem('duskriver.lang') === 'en');
} catch {}
setLang(lang);
