import { ease, mix } from './direction.js';

// A single reversible timeline. Lift clears the slot before the bank, the
// lens catches up with the print, then the roll unwinds a little later.
export function flight(p, wall = false) {
  const lift = ease(0, 0.33, p);
  const sweep = ease(0.09, 0.9, p);
  const arc = Math.sin(Math.PI * ease(0, 0.93, p));
  const bank = Math.sin(Math.PI * ease(0.05, 0.74, p));
  const settle = Math.sin(Math.PI * ease(0.52, 1, p));
  return {
    lift,
    sweep,
    pan: ease(0.015, 0.98, p),
    align: ease(0, 0.82, p),
    focus: ease(0.13, 0.88, p),
    dx: (wall ? -1 : 1) * (0.037 * bank - 0.032 * settle),
    dy: wall ? -0.095 * arc : 0.12 * lift * (1 - sweep) + 0.188 * arc,
    pitch: -0.125 * bank + 0.045 * settle,
    yaw: (wall ? -1 : 1) * (-0.248 * bank + 0.078 * settle),
    roll: (wall ? -1 : 1) * (-0.139 * bank + 0.048 * settle),
    push: 0.022 * settle,
  };
}

// Follow the lift with a small dolly and a wider field of view. Finishing
// on the optical axis lets the card stay centred even on very tall phones.
export function followPrint(shot, motion, x, y, wall = false, reading = false) {
  const { pan, roll, focus } = motion;
  const left = wall || reading;
  shot.x += (left ? -0.72 : 0.72) * pan + 0.13 * x * focus;
  shot.y -= (wall ? -0.25 : 0.17) * pan + 0.083 * y * focus;
  shot.h *= 1 - 0.15 * pan;
  shot.el += 2.2 * pan + 1.52 * y * focus;
  shot.az += (left ? -5.2 : 5.2) * pan + 3.35 * x * focus;
  shot.roll += roll * 14 - 0.64 * x * focus;
  shot.fov += 5 * pan;
  shot.u = mix(shot.u, 0.5, pan);
  shot.v = mix(shot.v, 0.5, pan);
}

export function photoSize(ratio, aspect) {
  const landscape = aspect > 1.08;
  // Keep the controls clear, including on short landscape phones.
  const border = 0.023;
  const width = ratio * (1 - 2 * border) + 2 * border;
  const height = Math.min(landscape ? 0.83 : 0.78, ((landscape ? 0.8 : 0.9) * aspect) / width);
  return { width, height, border };
}

// A wrist shake around the lower half of the print. Only the fastest
// stroke turns it edge-on. The remaining strokes get progressively smaller.
export const changeAt = 320;
export const shakeDuration = 760;
export function shake(ms, direction) {
  const swing =
    -0.72 * ease(0, 112, ms) +
    1.72 * ease(112, 240, ms) -
    2 * ease(240, 400, ms) +
    1.42 * ease(400, 534, ms) -
    0.53 * ease(534, 640, ms) +
    0.11 * ease(640, shakeDuration, ms);
  const turn = ease(changeAt - 76, changeAt + 76, ms);
  const side = turn < 0.5 ? turn : turn - 1;
  const lift = ease(0, 200, ms) * ease(shakeDuration, 405, ms);
  const speed = Math.sin(Math.PI * Math.abs(side));
  return {
    x: direction * swing * 0.045,
    y: 0.014 * lift - 0.008 * swing * swing,
    roll: -direction * swing * 0.155,
    yaw: direction * (0.2 * swing + Math.PI * side),
    pitch: -0.075 * lift,
    follow: 1 - lift,
    scale: 1 - 0.12 * lift - 0.12 * speed,
    glint: direction * (turn * 2 - 1),
    speed,
  };
}

// About six degrees horizontally and four vertically at full deflection.
export function photoTilt(view) {
  const strength = ease(0.58, 1, view.progress) * (view.album.shake?.follow ?? 1);
  return { yaw: 0.105 * view.lookX * strength, pitch: 0.074 * view.lookY * strength };
}
