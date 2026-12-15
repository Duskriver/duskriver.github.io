import { clamp, ease, mix } from './direction.js';
import { flight } from './flight.js';

// The room and the card share one requestAnimationFrame clock. A cancel at any
// point simply plays the same shot backwards from its current position.
export function cardViewer(id, reduce, prepare, interrupt, invalidate, album) {
  const opener = document.querySelector('#' + id + '-open');
  const dialog = document.querySelector('#' + id + '-view');
  const pdf = dialog.querySelector('.resume-pdf');
  const surface = dialog.querySelector('.card-gesture');
  const close = dialog.querySelector('.put-back');
  const pointers = new Map();
  const view = {
    progress: 0,
    hover: 0,
    lookX: 0,
    lookY: 0,
    time: 0,
    zoom: 1,
    updateBounds,
  };
  let up = false,
    paused = false,
    hovering = false;
  let tiltX = 0,
    tiltY = 0,
    zoom = 1,
    previous = 0;
  let bounds, tap, keyboard, startHover;

  function updateBounds(left, top, right, bottom) {
    bounds = { left, top, right, bottom };
    if (dialog.open) return;
    opener.hidden = left >= innerWidth - 8 || right < 8 || top >= innerHeight - 8 || bottom < 8;
    if (opener.hidden) return;
    opener.style.transform = 'translate3d(' + left + 'px,' + top + 'px,0)';
    opener.style.width = right - left + 'px';
    opener.style.height = bottom - top + 'px';
  }
  function inside(x, y) {
    return bounds && x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
  }
  function hover(on) {
    hovering = on;
    if (on) prepare(false);
    invalidate();
  }
  opener.addEventListener('pointerenter', () => hover(true));
  opener.addEventListener('pointerleave', () => hover(false));
  opener.addEventListener('focus', () => prepare(false));
  opener.addEventListener('click', (event) => {
    if (dialog.open || !view.available) return;
    keyboard = event.detail === 0;
    startHover = view.hover;
    interrupt();
    prepare(true);
    previous = performance.now();
    up = true;
    paused = hovering = false;
    surface.style.cursor = 'default';
    dialog.showModal();
    album?.open();
    invalidate();
  });
  function putBack() {
    if (!up) return;
    album?.close();
    up = false;
    tiltX = tiltY = 0;
    zoom = 1;
    tap = null;
    pointers.clear();
    invalidate();
  }
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    putBack();
  });
  close.addEventListener('click', putBack);

  function look(x, y) {
    tiltX = 2 * clamp(0.5 + (x - innerWidth * 0.5) / Math.min(0.84 * innerWidth, 0.72 * innerHeight)) - 1;
    tiltY = 2 * clamp(0.5 + (y - innerHeight * 0.5) / (0.86 * innerHeight)) - 1;
    invalidate();
  }
  function magnify(factor) {
    zoom = Math.max(1, Math.min(4, zoom * factor));
    invalidate();
  }
  function pair() {
    const [a, b] = pointers.values();
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
  }
  surface.addEventListener('pointerdown', (e) => {
    if (!up || e.button !== 0) return;
    surface.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, {
      x: e.clientX,
      y: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      started: performance.now(),
      drag: false,
      onCard: inside(e.clientX, e.clientY),
    });
    if (pointers.size > 1) for (const pointer of pointers.values()) pointer.drag = true;
  });
  surface.addEventListener('pointermove', (e) => {
    if (!up) return;
    const x = e.clientX,
      y = e.clientY,
      pointer = pointers.get(e.pointerId);
    surface.style.cursor = inside(x, y) ? (album || pdf ? 'pointer' : 'default') : 'zoom-out';
    if (album) {
      if (e.pointerType === 'mouse' && !reduce.matches) look(x, y);
      return;
    }
    if (!pointer) {
      if (e.pointerType !== 'touch') look(x, y);
      return;
    }
    const before = pointers.size === 2 ? pair() : 0;
    if (Math.hypot(x - pointer.startX, y - pointer.startY) > 6) pointer.drag = true;
    pointer.x = x;
    pointer.y = y;
    if (!before) look(x, y);
    else if (!pdf) magnify(pair() / before);
  });
  function release(e) {
    const pointer = pointers.get(e.pointerId);
    if (!pointer) return;
    pointers.delete(e.pointerId);
    if (album && e.type === 'pointerup' && !pointers.size) {
      const dx = e.clientX - pointer.startX,
        dy = e.clientY - pointer.startY;
      if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.25)) {
        album.turn(dx < 0 ? 1 : -1);
        return;
      }
      if (Math.hypot(dx, dy) > 8) return;
    }
    if (e.pointerType === 'touch' && !pointers.size) center();
    const now = performance.now();
    if (e.type !== 'pointerup' || pointer.drag || now - pointer.started > 510) {
      tap = null;
      return;
    }
    if (!pointer.onCard && !inside(e.clientX, e.clientY)) {
      putBack();
      return;
    }
    if (album) {
      album.turn(1);
      return;
    }
    if (pdf) {
      if (pointer.onCard && inside(e.clientX, e.clientY) && view.progress >= 0.9) pdf.click();
      return;
    }
    if (tap && now - tap.time < 360 && Math.hypot(tap.x - e.clientX, tap.y - e.clientY) < 34) {
      zoom = zoom > 1.08 ? 1 : 2.65;
      tap = null;
      invalidate();
    } else tap = { time: now, x: e.clientX, y: e.clientY };
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    surface.addEventListener(type, release);
  function center() {
    tiltX = tiltY = 0;
    invalidate();
  }
  dialog.addEventListener('pointerleave', center);
  surface.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (!up || album || pdf) return;
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      magnify(Math.exp(-delta * (e.ctrlKey ? 0.008 : 0.00148)));
    },
    { passive: false }
  );
  dialog.addEventListener('keydown', (e) => {
    if (!up || e.ctrlKey || e.metaKey || e.altKey) return;
    if (album) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (!e.repeat) album.turn(e.key === 'ArrowRight' ? 1 : -1);
      } else if (e.target === surface && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        if (!e.repeat) album.turn(1);
      }
      return;
    }
    if (e.target === close) return;
    // Enter follows the focused PDF link. Only the star card has a zoom view.
    if (pdf && !e.key.startsWith('Arrow') && e.key !== 'Home') return;
    switch (e.key.toLowerCase()) {
      case ' ':
        paused = !paused;
        break;
      case 'enter':
        zoom = zoom > 1.08 ? 1 : 2.65;
        break;
      case 'r':
      case 'home':
      case '0':
        zoom = 1;
        center();
        break;
      case '+':
      case '=':
        magnify(1.22);
        break;
      case '-':
        magnify(1 / 1.22);
        break;
      case 'arrowleft':
        tiltX = -0.9;
        break;
      case 'arrowright':
        tiltX = 0.9;
        break;
      case 'arrowup':
        tiltY = -0.9;
        break;
      case 'arrowdown':
        tiltY = 0.9;
        break;
      default:
        return;
    }
    e.preventDefault();
    invalidate();
  });

  function frame(now, dt, available) {
    const reduced = reduce.matches;
    const smooth = (from, to, speed) =>
      reduced || Math.abs(to - from) < 0.0003 ? to : mix(from, to, 1 - Math.exp(-speed * dt));
    view.now = now;
    view.reduced = reduced;
    view.available = available;
    if (!available) opener.hidden = true;
    const over = available && !dialog.open && hovering && !reduced ? 1 : 0;
    if (!dialog.open) view.hover = smooth(view.hover, over, 13);
    if (!paused && !reduced) view.time += dt;
    if (dialog.open) {
      const elapsed = Math.min(64, Math.max(0, now - previous));
      previous = now;
      if (!album?.switching)
        view.progress = reduced ? Number(up) : clamp(view.progress + elapsed / (up ? 1470 : -1120));
      view.hover = up ? startHover * ease(0.27, 0, view.progress) : smooth(view.hover, 0, 17);
      view.lookX = smooth(view.lookX, reduced ? 0 : tiltX, 9.4);
      view.lookY = smooth(view.lookY, reduced ? 0 : tiltY, 9.4);
      view.zoom = smooth(view.zoom, zoom, 8.4);
      if (view.progress !== 1 || !view.settled) {
        document.body.style.setProperty('--picked', ease(0.025, 0.245, view.progress));
        document.body.style.setProperty('--rack', ease(0.1, 0.75, view.progress));
        close.style.opacity = ease(0.32, 0.68, view.progress);
        if (album || pdf) dialog.style.setProperty('--controls', ease(0.54, 0.88, view.progress));
      }
      view.settled = view.progress === 1;
      if (!up && !view.progress) {
        view.lookX = view.lookY = 0;
        view.zoom = 1;
        paused = false;
        dialog.close();
        invalidate();
        if (!keyboard) opener.blur();
        view.hover = 0;
      }
    }
    view.motion = flight(view.progress, !!album);
    view.playing = !pdf && !album && dialog.open && up && !paused && !reduced;
    view.animating =
      view.hover !== over ||
      (dialog.open &&
        (view.progress !== Number(up) ||
          (!reduced && (view.lookX !== tiltX || view.lookY !== tiltY)) ||
          view.zoom !== zoom));
    album?.frame(view);
    return view;
  }
  return {
    frame,
    get active() {
      return dialog.open;
    },
  };
}
