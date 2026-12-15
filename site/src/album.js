import { photos } from './data.js';
import { offline } from './images.js';
import { changeAt, shake, shakeDuration } from './flight.js';

const wrap = (i) => (i + photos.length) % photos.length;

export function albumViewer(invalidate, play) {
  const dialog = document.querySelector('#photo-view');
  const count = dialog.querySelector('output');
  const loading = new Set();
  let current = 0,
    target = 0,
    pending = 0,
    direction = 1;
  let elapsed,
    lastFrame,
    closing = false,
    travel;
  const state = { index: 0, images: [] };
  // Keep the wall print visible until the original is ready, even on slow links.
  const preview = new Image();
  preview.onload = () => {
    state.images[0] ??= preview;
    invalidate();
  };
  preview.onerror = () => load(0);
  preview.src = __WALL_PREVIEW__;
  const number = (i) => String(i).padStart(2, '0');
  function showNumber() {
    count.textContent = number(current + 1) + ' / ' + number(photos.length);
  }
  function load(i) {
    if ((state.images[i] && state.images[i] !== preview) || loading.has(i)) return;
    const img = new Image();
    loading.add(i);
    img.onload = () => {
      loading.delete(i);
      state.images[i] = img;
      invalidate();
    };
    img.onerror = () => {
      loading.delete(i);
      if (pending === i) {
        pending = target;
        count.textContent = document.documentElement.lang === 'en' ? 'Retry' : '请重试';
        invalidate();
      }
    };
    offline.then((sources) => {
      img.src = sources?.[photos[i]] || 'assets/' + photos[i];
    });
  }
  function prepare(open) {
    load(current);
    if (!open) return;
    load(wrap(current - 1));
    load(wrap(current + 1));
  }
  function turn(step) {
    if (closing) return;
    direction = step;
    pending = wrap(pending + step);
    load(pending);
    invalidate();
  }
  dialog.querySelector('.prev').onclick = () => turn(-1);
  dialog.querySelector('.next').onclick = () => turn(1);
  function open() {
    closing = false;
    showNumber();
    play('lift');
  }
  function close() {
    closing = true;
    pending = current;
    if (elapsed === undefined) play('land');
  }
  function frame(view) {
    const { now, reduced, progress } = view;
    if (!progress) closing = false;
    if (progress === 1 && elapsed === undefined && pending !== current && state.images[pending]) {
      state.source = current;
      target = pending;
      travel = direction;
      elapsed = 0;
      lastFrame = now;
      if (!reduced) play('flutter');
    }
    if (elapsed !== undefined) {
      const delta = Math.max(0, now - lastFrame) * (closing ? 3 : 1);
      // Closing before the cut unwinds the first stroke. After the cut
      // finish settling the new print, keeping the visible photo either way.
      const rewind = closing && current !== target;
      const step = Math.min(48, delta);
      elapsed = reduced ? (rewind ? 0 : shakeDuration) : elapsed + (rewind ? -step : step);
      lastFrame = now;
      if (elapsed >= changeAt && current !== target) {
        current = target;
        play('snap');
        showNumber();
        prepare(true);
      }
      if ((rewind && elapsed <= 0) || elapsed >= shakeDuration) {
        target = current;
        elapsed = undefined;
      }
    }
    state.shake = elapsed === undefined ? null : shake(elapsed, travel);
    state.target = target;
    state.index = current;
    view.album = state;
    view.animating ||= elapsed !== undefined || (pending !== current && !!state.images[pending]);
    if (dialog.open) dialog.setAttribute('aria-busy', String(pending !== target && !state.images[pending]));
  }
  showNumber();
  return {
    frame,
    prepare,
    open,
    close,
    turn,
    get switching() {
      return elapsed !== undefined;
    },
  };
}
