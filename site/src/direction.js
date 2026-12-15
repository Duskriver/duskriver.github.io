// The position in the film is a scroll distance measured in viewport units.
// All interpolation is reversible, including the floppy, lens, and CRT changes.
export const end = 10.83;
export const clamp = (v) => Math.min(1, Math.max(0, v));
export function ease(a, b, t) {
  const p = clamp((t - a) / (b - a));
  return p * p * (3 - 2 * p);
}
export const mix = (a, b, p) => a + (b - a) * p;

// The pen runs on elapsed milliseconds even when the camera is at rest.
export function helloAt(elapsed, reduced) {
  const written = 2480,
    fade = 5150,
    cycle = 5800;
  const ms = reduced ? written : elapsed % cycle;
  // Ease into and out of each stroke without stopping at every letter.
  const stroke = (start, end) => mix(clamp((ms - start) / (end - start)), ease(start, end, ms), 0.4);
  return {
    pen: stroke(0, 650) + stroke(690, 1840) + stroke(1890, 2210),
    dot: ease(2330, written, ms),
    opacity: ease(cycle, fade, ms),
    wait: ms >= written && ms < fade ? fade - ms : 0,
  };
}

export const cuts = [1.55, 2.04, 3.88, 5.94, 7.92, 9.92];
// Pausing the wheel in a dissolve should leave a readable, fully lit shot.
// Negative motion can return to the previous shot, even halfway through a cut.
const transitions = [
  [0.14, 0.935],
  [1.37, 1.89],
  [1.91, 2.5],
  [3.45, 4.4],
  [5.58, 6.49],
  [7.56, 8.48],
  [9.56, 10.61],
];
export function restAt(t, forward) {
  for (const [from, to] of transitions) {
    if (t < from || t > to) continue;
    return forward ? to + 0.006 : from - 0.006;
  }
  return t;
}
export function signal(t, reduced) {
  if (reduced) return 0;
  let pulse = 0;
  for (const x of cuts) pulse = Math.max(pulse, ease(0.13, 0.011, Math.abs(t - x)));
  return pulse;
}

// time, focus xyz, azimuth, elevation, roll, vertical field of view, gate height,
// principal point from top left. The last three columns reframe a portrait gate.
// prettier-ignore
const keys=[
 [0,    .9,1.59,.85,  16,15,0,  29,6.32,.5,.448,   8.25,.5,.455],
 [.37,   .08,1.5,1.1, 28,17,-3, 33,4.96,.52,.442,  5.16,.5,.48],
 [.95,   .48,.96,2.08, 35,24,-7, 39,2.36,.495,.48, 3.25,.51,.48],
 [1.36,  .5,.97,1.84, 12,18,-4, 41,1.35,.49,.49,  1.99,.5,.46],
 [1.62,  .41,.97,1.42,-12,5,0,  36,1.07,.56,.54,  1.78,.5,.51],
 [1.96,  .07,2.14,1.32,-21,0,3,  34,2.71,.476,.59, 3.15,.5,.51],
 [2.35,  0,2.3,1.38, -11,4,1.2,  30,2.84,.334,.51,  2.62,.5,.35],
 [2.82,  0,2.3,1.38,  -5,2,0,  28,2.60,.312,.488, 2.53,.5,.327],
 [3.46,  0,2.3,1.38,  -2,1,0,  27,2.52,.312,.488, 2.5,.5,.324],
 [3.88,  0,2.28,1.36, 0,0,-2,   36,1.70,.5,.50,   2.09,.5,.5],
 [4.34,  0,2.3,1.38,  10,-4,-1,  30,2.74,.676,.47,  2.63,.5,.332],
 [4.91,  0,2.3,1.38,  5,-1,0,    28,2.6,.69,.488, 2.53,.5,.327],
 [5.63,  0,2.3,1.38,  2,2,0,   27,2.52,.69,.488, 2.51,.5,.324],
 [5.94,  0,2.3,1.38,  0,6,1,   30,2.17,.50,.50,  2.3,.5,.48],
 [6.45,  0,2.3,1.38, -10,5,0,  28,2.8,.324,.492, 2.56,.5,.33],
 [6.84,  0,2.3,1.38, -5,1,0,   27,2.65,.312,.49, 2.55,.5,.324],
 [7.58,  0,2.3,1.38, -3,0,0,   27,2.61,.312,.49, 2.55,.5,.325],
 [7.92,  0,2.3,1.38,  0,3,-1,   31,2.03,.5,.5,    2.22,.5,.465],
 [8.42,  0,2.3,1.38, 10,-3,-1,  30,2.74,.676,.47, 2.63,.5,.332],
 [8.84,  0,2.3,1.38,  5,-1,0,   28,2.6,.69,.488,  2.53,.5,.327],
 [9.56,  0,2.3,1.38,  2,2,0,    27,2.52,.69,.488, 2.51,.5,.324],
 [9.92,  0,2.12,1.25,-19,7,2,  33,3.57,.44,.48,  3.72,.5,.415],
 [10.44,.9,1.8,.93, -34,14,1,  32,5.44,.29,.47,   7.96,.5,.413],
 [10.83,.9,1.73,.94,-27,9,0,   29,5.94,.29,.456,  8.25,.5,.344]
];
function tangent(i, col) {
  if (!i || i === keys.length - 1) return 0;
  const [a, b, c] = keys.slice(i - 1, i + 2);
  const l = (b[col] - a[col]) / (b[0] - a[0]),
    r = (c[col] - b[col]) / (c[0] - b[0]);
  return l * r > 0 ? (2 * l * r) / (l + r) : 0;
}
const slopes = keys.map((k, i) => k.map((v, j) => tangent(i, j)));
function sample(t) {
  let i = 0;
  while (i < keys.length - 2 && keys[i + 1][0] < t) i++;
  const a = keys[i],
    b = keys[i + 1],
    span = b[0] - a[0],
    v = clamp((t - a[0]) / span);
  return a.map(
    (av, j) =>
      mix(av, b[j], v * v * (3 - 2 * v)) +
      span * v * (1 - v) * ((1 - v) * slopes[i][j] - v * slopes[i + 1][j])
  );
}

export function lens(t, aspect, portrait, px, py) {
  let [, x, y, z, az, el, roll, fov, h, u, v, pw, pu, pv] = sample(t);
  if (portrait) {
    h = pw / Math.min(0.68, aspect);
    u = pu;
    v = pv;
    if (aspect > 0.7) v += 0.018 * ease(0.7, 1, aspect) * ease(1.25, 2.25, t) * ease(10.5, 9.6, t);
    // On tall screens look further down the desk, then meet the same drive close-up.
    const overhead = ease(0.96, 0.48, aspect) * ease(0.73, 0, t);
    el += 15 * overhead;
    az -= 6 * overhead;
    roll *= 0.6;
  } else {
    // Protect the screen edges as well as the text in a narrow landscape window.
    const wideShot = ease(1.1, 0, t);
    const closeUp = ease(1.94, 2.5, t) * ease(9.92, 9.58, t);
    const endShot = ease(9.94, 10.56, t);
    const minimumWidth = 1.47 + 0.07 * wideShot + 0.236 * closeUp + 0.63 * endShot;
    h *= Math.max(1, minimumWidth / aspect);
    if (aspect > 2.12) h *= Math.max(0.906, 2.12 / aspect);
  }
  const active = 1 - 0.8 * ease(0.4, 1, t) * ease(10.44, 9.86, t);
  return { x, y, z, az: az + px * active * 3, el: el + py * active * 1.95, roll, fov, h, u, v };
}
