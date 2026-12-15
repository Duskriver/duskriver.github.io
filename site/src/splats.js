import { CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor } from 'three/webgpu';
import {
  Fn,
  If,
  abs,
  add,
  attribute,
  bool,
  cameraPosition,
  cameraProjectionMatrix,
  clamp,
  cos,
  div,
  dot,
  exp,
  float,
  floor,
  fract,
  length,
  mat3,
  max,
  mix,
  mod,
  mul,
  normalize,
  positionGeometry,
  pow,
  select,
  sin,
  smoothstep,
  sqrt,
  sub,
  varyingProperty,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { surface } from './materials.js';

const ribbon = Fn(
  ([u]) => {
    return sub(930, mul(97, u))
      .sub(mul(203, sin(mul(6.2831853, u).add(0.12))).mul(sin(mul(Math.PI, u))))
      .sub(mul(58, sin(mul(Math.PI, u))));
  },
  { u: 'float', return: 'float' }
);
const twinkle = Fn(
  ([t, seed]) => {
    const phase = seed.mul(319.4);
    const breath = add(0.82, mul(0.54, sin(t.mul(add(1.6, seed.mul(2.65))).add(phase)))).add(
      mul(0.26, sin(t.mul(5.4).add(seed.mul(73))))
    );
    const glint = pow(add(0.5, mul(0.5, sin(t.mul(add(0.91, seed.mul(0.81))).add(seed.mul(167.3))))), 18);
    return max(0.14, breath).add(mul(1.82, glint));
  },
  { t: 'float', seed: 'float', return: 'float' }
);
// Keep each instance in its original far-to-near order. The camera translates
// along parallel axes, so no resort is needed when tilting or zooming.
export function splats({ seconds, aperture, viewportPx }) {
  const offset = varyingProperty('vec2');
  const light = varyingProperty('vec4');
  const vertexNode = Fn(() => {
    const center = attribute('center', 'vec3');
    const detail = attribute('detail', 'vec2');
    const covA = attribute('covA', 'vec3'),
      covB = attribute('covB', 'vec3');
    const radiance = attribute('radiance', 'vec4');
    const hidden = bool(false).toVar();
    const kind = detail.x,
      seed = detail.y;
    const t = seconds,
      wave = seed.mul(6.2831853);
    const p = center.toVar();
    const depthFactor = sub(1.0, center.z.div(1900)).toVar();
    const gain = float(1).toVar(),
      turn = float(0).toVar();
    const pigment = radiance.toVar();
    const R = mat3(1, 0, 0, 0, 1, 0, 0, 0, 1).toVar();
    If(kind.lessThan(2.5).or(kind.greaterThan(13.5).and(kind.lessThan(14.5))), () => {
      // Orbital motion. The disc drifts through a more distant shell.
      // The time-dependent shear is bounded to keep the arms intact.
      const axis = vec2(9.5, 863.5).mul(depthFactor);
      const r = p.xy.sub(axis).toVar();
      const dist = length(r).div(depthFactor);
      const inner = sub(1, smoothstep(40, 870, dist));
      turn.assign(
        t.mul(0.022).add(inner.mul(mul(0.115, sin(mul(0.114, t))).add(mul(0.051, sin(mul(0.185, t))))))
      );
      If(kind.greaterThan(13.5), () => {
        turn.assign(mul(0.075, sin(mul(0.077, t))).add(mul(0.038, sin(mul(0.093, t)))));
        const footprint = covA.x.add(covB.x).div(depthFactor.mul(depthFactor));
        const point = sub(1, smoothstep(18, 68, footprint)).mul(
          smoothstep(0.058, 0.2, max(max(pigment.r, pigment.g), pigment.b))
        );
        gain.assign(mix(1, twinkle(t, seed), point));
      })
        .ElseIf(kind.greaterThan(1.5), () => {
          // Dust flows faster through each arm. Fade at the end of each orbit segment.
          const k = fract(seed.mul(73.4).add(t.mul(add(0.069, mul(0.073, seed)))));
          turn.addAssign(k.sub(0.5).mul(add(0.36, inner.mul(0.47))));
          r.mulAssign(add(1, mul(0.095, sub(0.5, k))));
          gain.assign(pow(max(0, sin(mul(Math.PI, k))), 1.45).mul(add(0.86, twinkle(t, seed).mul(0.73))));
        })
        .ElseIf(kind.greaterThan(0.5), () => {
          gain.assign(twinkle(t, seed));
        });
      const c = cos(turn),
        s = sin(turn);
      R.assign(mat3(c, s, 0, s.negate(), c, 0, 0, 0, 1));
      p.xy.assign(axis.add(R.mul(vec3(r, 0)).xy));
    })
      .ElseIf(kind.lessThan(3.5), () => {
        gain.addAssign(mul(0.115, sin(t.mul(0.95).add(p.y.mul(0.006)))));
      })
      .ElseIf(kind.greaterThan(8.5).and(kind.lessThan(9.5)), () => {
        gain.assign(
          add(1.12, mul(0.58, sin(t.mul(2.31).add(p.y.mul(0.163))))).add(
            mul(0.3, cos(t.mul(3.1).add(p.x.mul(0.35))))
          )
        );
      })
      .ElseIf(kind.greaterThan(10.5).and(kind.lessThan(11.5)), () => {
        const k = fract(seed.mul(83).add(t.mul(add(0.057, mul(0.079, seed)))));
        p.y.addAssign(k.sub(0.5).mul(107));
        p.x.addAssign(
          sin(wave.mul(97).add(k.mul(4.2)))
            .mul(13)
            .add(k.mul(11))
        );
        gain.assign(
          pow(max(0, sin(mul(Math.PI, k))), 1.45).mul(
            add(0.56, mul(0.25, sin(t.mul(2.9).add(wave)))).add(twinkle(t, seed).mul(0.41))
          )
        );
      })
      .ElseIf(kind.greaterThan(11.5).and(kind.lessThan(12.5)), () => {
        gain.assign(
          add(0.34, mul(2, pow(max(0, sin(wave.mul(19).add(t.mul(add(1.36, mul(1.46, seed)))))), 4)))
        );
      })
      .ElseIf(kind.greaterThan(12.5).and(kind.lessThan(13.5)), () => {
        const k = fract(seed.mul(125).add(t.mul(add(0.042, seed.mul(0.062)))));
        p.y.subAssign(k.sub(0.5).mul(320).mul(depthFactor));
        p.x.addAssign(sin(k.mul(5.6).add(wave)).mul(37).add(k.mul(41)).mul(depthFactor));
        gain.assign(
          pow(max(0, sin(k.mul(Math.PI))), 1.8).mul(add(0.61, mul(0.33, sin(wave.add(t.mul(1.88))))))
        );
      })
      .ElseIf(kind.greaterThan(14.5).and(depthFactor.greaterThan(9.5)), () => {
        // Each meteor appears briefly, with a trail that fades from the head back.
        const id = floor(depthFactor.add(0.5)).sub(10);
        const start = select(
          id.lessThan(0.5),
          vec2(540, 794),
          select(id.lessThan(1.5), vec2(1647, 1004), vec2(1390, 677))
        );
        const run = select(
          id.lessThan(0.5),
          vec2(-541, 375),
          select(id.lessThan(1.5), vec2(-617, 277), vec2(-570, 395))
        );
        const lag = clamp(p.x.div(depthFactor).add(823.5).div(1000), 0, 1);
        const f = mod(t.add(37).sub(select(id.lessThan(0.5), 2.9, select(id.lessThan(1.5), 15.1, 29.4))), 37)
          .sub(lag.mul(0.56))
          .div(1.55);
        hidden.assign(f.lessThanEqual(0).or(f.greaterThanEqual(1)));
        const trail = start.add(run.mul(f));
        p.xy.assign(vec2(trail.x.sub(823.5), sub(1949.5, trail.y)).mul(depthFactor));
        gain.assign(
          pow(max(sin(f.mul(Math.PI)), 0), 1.4).mul(sub(1, smoothstep(0.61, 0.99, f.add(lag.mul(0.3)))))
        );
      })
      .ElseIf(kind.greaterThan(14.5), () => {
        // The path starts at the tree's star and curves up into the galaxy.
        const u0 = clamp(p.y.div(depthFactor).sub(209.5).div(654), 0, 1);
        const u = fract(u0.add(t.mul(add(0.034, mul(0.057, seed)))));
        const d = div(1, mix(0.907, 0.124, u));
        const spread0 = add(4, mul(46, pow(u0, 0.64)));
        const spread = add(4, mul(46, pow(u, 0.64)));
        const across = p.x.div(depthFactor).add(823.5).sub(ribbon(u0)).div(spread0);
        const dx = across.mul(spread.mul(0.94)).add(
          sin(u.mul(15).add(seed.mul(131)).add(t.mul(0.43)))
            .mul(spread)
            .mul(0.47)
        );
        const x = ribbon(u)
          .sub(823.5)
          .add(dx)
          .add(
            sin(t.mul(0.53).add(u.mul(11)))
              .mul(22)
              .mul(sin(mul(Math.PI, u)))
          );
        const y = add(209.5, u.mul(654)).add(
          sin(u.mul(9).add(wave.mul(3)))
            .mul(spread)
            .mul(0.42)
        );
        p.assign(vec3(vec2(x, y).mul(d), mul(1900, sub(1, d))));
        R.assign(R.mul(d.div(depthFactor)));
        gain.assign(
          add(0.72, mul(0.84, twinkle(t, seed)))
            .mul(smoothstep(0, 0.077, u))
            .mul(sub(1, smoothstep(0.41, 1, u)))
        );
        const hue = mix(
          mix(vec3(1, 0.55, 0.2), vec3(1, 0.93, 0.73), fract(seed.mul(19))),
          mix(vec3(0.52, 0.82, 1), vec3(1, 0.68, 0.95), fract(seed.mul(37))),
          smoothstep(0.25, 0.85, u)
        );
        pigment.rgb.assign(hue.mul(max(max(pigment.r, pigment.g), pigment.b)));
      });

    const eye = p.sub(cameraPosition);
    const z = eye.z.negate();
    const clip = cameraProjectionMatrix.mul(vec4(eye, 1));
    const focal = cameraProjectionMatrix.element(1).y;
    const reach = max(cameraProjectionMatrix.element(0).x, focal)
      .mul(4.6)
      .mul(sqrt(covA.x.add(covB.x).add(covB.z)));
    const outside = max(abs(clip.x), abs(clip.y)).greaterThan(z.mul(1.012).add(reach));
    const result = vec4(2, 2, 2, 1).toVar();
    offset.assign(positionGeometry.xy.mul(3.16));
    light.assign(vec4(0));
    If(hidden.not().and(z.greaterThanEqual(1)).and(outside.not()), () => {
      // Project the rotated 3D covariance with the perspective Jacobian.
      const C = mat3(covA, vec3(covA.y, covB.x, covB.y), vec3(covA.z, covB.y, covB.z));
      const scale = viewportPx.y.mul(0.5).mul(focal).div(z);
      const jx = vec3(1, 0, eye.x.div(z)).mul(scale).mul(R);
      const jy = vec3(0, 1, eye.y.div(z)).mul(scale).mul(R);
      const a = dot(jx, C.mul(jx)),
        b = dot(jx, C.mul(jy)),
        d = dot(jy, C.mul(jy));
      const determinant = max(1e-11, a.mul(d).sub(b.mul(b)));
      const coc = abs(max(depthFactor, 0.35).reciprocal().oneMinus())
        .mul(aperture)
        .mul(viewportPx.y)
        .mul(0.00078);
      const blur = select(radiance.a.greaterThan(0), 0.083, 0.124).add(
        coc.mul(coc).mul(smoothstep(0.16, 0.96, length(clip.xy.div(z))))
      );
      const xx = a.add(blur),
        yy = d.add(blur);
      // Preserve sub-pixel star energy as the footprint widens.
      const energy = sqrt(determinant.div(max(1e-10, xx.mul(yy).sub(b.mul(b)))));
      const mid = xx.add(yy).mul(0.5),
        leg = length(vec2(xx.sub(yy).mul(0.5), b));
      const lambda = mid.add(leg),
        minor = max(blur, mid.sub(leg));
      const major = select(
        abs(b).greaterThan(0.000001),
        normalize(select(xx.greaterThan(yy), vec2(lambda.sub(yy), b), vec2(b, lambda.sub(xx)))),
        select(xx.greaterThan(yy), vec2(1, 0), vec2(0, 1))
      );
      const px = major
        .mul(sqrt(lambda).mul(offset.x))
        .add(vec2(major.y.negate(), major.x).mul(sqrt(minor).mul(offset.y)));
      light.assign(pigment.mul(gain).mul(energy));
      result.assign(vec4(clip.xy.add(px.mul(2).mul(clip.w).div(viewportPx)), clip.zw));
    });
    return result;
  })();
  return surface(
    () => {
      const d = dot(offset, offset);
      d.greaterThan(10).discard();
      return light.mul(exp(d.mul(-0.5)));
    },
    {
      vertexNode,
      transparent: true,
      blending: CustomBlending,
      blendEquation: AddEquation,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlphaFactor,
      depthTest: false,
      depthWrite: false,
    }
  );
}
