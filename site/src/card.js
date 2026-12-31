import {
  abs,
  dot,
  exp,
  floor,
  fwidth,
  length,
  max,
  min,
  mix,
  normalViewGeometry,
  positionGeometry,
  pow,
  sin,
  smoothstep,
  texture,
  uniform,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';
import { surface, grain } from './materials.js';
import * as T from 'three/webgpu';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { light } from './studio.js';
import { makeArt } from './machine.js';
import { ease } from './direction.js';
import { aspect, developNight, loadNight } from './night.js';
import { fly, track } from './projection.js';
import { offline } from './images.js';

export const poster = __CARD_PREVIEW__;
export function fullPoster() {
  return offline.then((sources) => sources?.night || 'assets/night.webp');
}

const width = 1.12,
  margin = 0.037,
  caption = 0.118;
const height = width * ((1 - margin * 2) / aspect + margin + caption);
const lean = -0.245;

// A single ink mask, including the little compass roses flanking the title.
// The paper grain and foil reflection are lit in the shader as it turns.
function imprint(english) {
  return makeArt(1440, 170, (ctx) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.font = english
      ? 'italic 63px Georgia, "Times New Roman", serif'
      : '65px "Songti SC", "STSong", "Noto Serif CJK SC", serif';
    if (english) ctx.fillText('Under the Stars', 720, 86);
    else [...'星河之下'].forEach((c, i) => ctx.fillText(c, 720 + 108 * (i - 1.5), 89));
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(720, 85);
      ctx.scale(side, 1);
      ctx.beginPath();
      ctx.moveTo(268, 0);
      ctx.lineTo(462, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(480, 0, 3.3, 0, 2 * Math.PI);
      ctx.fill();
      ctx.translate(525, 0);
      ctx.beginPath();
      ctx.moveTo(0, -32);
      for (let i = 0; i < 4; i++) {
        ctx.quadraticCurveTo(2, -2, 32, 0);
        ctx.rotate(Math.PI / 2);
      }
      ctx.fill();
      ctx.restore();
    }
  });
}

function paper(invalidate) {
  const cover = new T.TextureLoader().load(poster, invalidate);
  cover.anisotropy = 4;
  const uniforms = {
    cover: texture(cover),
    live: texture(),
    ink: texture(),
    reveal: uniform(0),
    focus: uniform(0),
    over: uniform(0),
    seconds: uniform(0),
    turn: uniform(new T.Vector2()),
  };
  const { live, ink, reveal, focus, over, seconds, turn } = uniforms;
  return surface(
    () => {
      const uv = positionGeometry.xy.div(width).add(vec2(0.5, (0.5 * height) / width));
      const size = vec2(1 - 2 * margin, height / width - caption - margin);
      const st = uv.sub(vec2(margin, caption)).div(size);
      const edge = min(st, st.oneMinus()).mul(size);
      const d = min(edge.x, edge.y);
      const aa = max(fwidth(d), 0.0001);
      const printed = smoothstep(aa.mul(-0.48), aa.mul(0.48), d);
      const n = normalViewGeometry;
      const illumination = dot(n, vec3(-0.62, 0.84, 0.64).normalize())
        .mul(0.18)
        .add(0.89);
      const fiber = (scale) => grain(floor(uv.mul(scale))).sub(0.5);
      const gleam = uv.x
        .add(uv.y.mul(0.38))
        .sub(0.75)
        .add(turn.x.mul(0.94))
        .add(turn.y.mul(0.24))
        .add(focus.negate().add(0.5).mul(1.75));
      const shine = exp(gleam.mul(gleam).mul(-21));
      const paper = mix(vec3(0.96, 0.884, 0.742), vec3(1, 0.962, 0.876), focus).toVar();
      paper.mulAssign(
        illumination.mul(smoothstep(0, 0.14, uv.y).oneMinus().mul(focus.oneMinus()).mul(0.21).oneMinus())
      );
      paper.addAssign(fiber(1600).add(fiber(520).mul(0.36)).mul(0.055).add(shine.mul(0.043)));
      const stamp = ink.sample(vec2(uv.x, uv.y.div(caption))).a;
      const foil = mix(vec3(0.36, 0.21, 0.106), vec3(0.79, 0.53, 0.21), shine.mul(0.83).add(0.09));
      paper.assign(mix(paper, foil, stamp));
      paper.assign(
        mix(
          paper,
          foil,
          smoothstep(0.0005, aa.add(0.0016), abs(d.add(0.0055)))
            .oneMinus()
            .mul(0.52)
        )
      );
      const picture = mix(uniforms.cover.sample(st).rgb, live.sample(st.flipY()).rgb, reveal).toVar();
      picture.mulAssign(focus.oneMinus().mul(0.28).add(over.mul(0.17)).add(1));
      const sparkle = pow(sin(seconds.mul(2.58)).mul(0.5).add(0.5), 4);
      const rays = abs(st.sub(vec2(0.558, 0.384)).mul(size));
      const star = exp(length(rays).mul(-18))
        .mul(0.42)
        .add(exp(min(rays.x, rays.y).mul(-295).sub(max(rays.x, rays.y).mul(23))));
      picture.addAssign(
        vec3(1, 0.8, 0.51).mul(star).mul(sparkle.mul(0.96).add(0.36).add(over)).mul(focus.oneMinus())
      );
      const c = mix(paper, picture, printed).toVar();
      c.addAssign(
        vec3(1, 0.936, 0.76).mul(over.mul(0.088).add(0.048)).mul(shine).mul(st.y.mul(0.53).add(0.47))
      );
      c.addAssign(pow(n.z.saturate().oneMinus(), 3).mul(0.16));
      const brightness = light.intensity.mul(light.quiet.mul(over.mul(0.64).oneMinus()).oneMinus());
      return vec4(c.mul(mix(brightness, 1, focus)), 1);
    },
    { uniforms }
  );
}

export function makePrint(renderer, scene, camera, stand, invalidate) {
  const print = new T.Mesh(new RoundedBoxGeometry(width, height, 0.034, 4, 0.017), paper(invalidate));
  const ink = [imprint(false), imprint(true)];
  const uniforms = print.material.uniforms;
  scene.add(print);
  let loading = false,
    night,
    ready = 0,
    lastTime,
    lastView,
    failed = false;
  const supported =
    renderer.backend.isWebGPUBackend ||
    renderer.getContext().getExtension('EXT_color_buffer_float') ||
    renderer.getContext().getExtension('EXT_color_buffer_half_float');

  // Start the transfer with the desk. Only unpack the points and allocate
  // GPU resources when the card opens, reusing even an in-flight request.
  let preload = supported ? loadNight('low').catch(() => null) : null;
  let coverRequested = false;
  async function prepare(open) {
    if (!coverRequested) {
      coverRequested = true;
      fullPoster().then((src) => {
        new T.TextureLoader().load(
          src,
          (tex) => {
            tex.anisotropy = 4;
            const preview = uniforms.cover.value;
            uniforms.cover.value = tex;
            preview.dispose();
            invalidate();
          },
          undefined,
          () => {
            coverRequested = false;
          }
        );
      });
    }
    if (!open || !supported || loading || night || failed) return;
    loading = true;
    try {
      const data = await preload;
      preload = null;
      night = await developNight(renderer, data ?? (await loadNight('high')));
      uniforms.live.value = night.texture;
      invalidate();
    } catch (error) {
      console.warn('Keeping the printed cover.', error);
    } finally {
      loading = false;
    }
  }

  function compose(view, language) {
    const { progress: p, motion: m, lookX, lookY, hover, time, zoom, now, reduced } = view;
    const fit = Math.min(0.838, (0.806 * camera.aspect * height) / width);
    const scale = stand.scale.x;
    const half = height * 0.5 * scale;
    print.scale.setScalar(scale);
    print.position.set(0, 0.092 * scale + half * Math.cos(lean) + 0.04 * hover, half * Math.sin(lean));
    print.position.applyQuaternion(stand.quaternion).add(stand.position);
    print.quaternion.copy(stand.quaternion);
    print.rotateX(lean + 0.04 * hover);
    print.rotateY(0.084 * hover);
    const pull = ease(0.35, 0.91, p);
    const x = lookX * pull,
      y = lookY * pull;
    const distance = fly(print, camera, view, half, fit, x, y);
    uniforms.ink.value = ink[language];
    uniforms.focus.value = m.focus;
    uniforms.over.value = hover;
    uniforms.seconds.value = time;
    uniforms.turn.value.set(x, y);
    if (p && night && !failed) {
      const h = Math.max(720, Math.min(1800, Math.ceil(renderer.domElement.height * fit)));
      const eyeX = x + 1.33 * m.yaw,
        eyeY = y + 1.62 * m.pitch;
      const key = [h, eyeX, eyeY, zoom].join('|');
      if (key !== lastView || time - lastTime >= 1 / 48) {
        try {
          night.draw(h, time, eyeX, eyeY, zoom);
          lastView = key;
          lastTime = time;
          ready ||= now;
        } catch (error) {
          failed = true;
          console.warn('Keeping the printed cover.', error);
          renderer.setRenderTarget(null);
          uniforms.reveal.value = 0;
        }
      }
    }
    const fade = reduced ? 1 : ease(0, 230, now - ready);
    if (p && ready && fade < 1) invalidate();
    uniforms.reveal.value = ready && !failed ? fade * ease(0, 0.36, p) : 0;
    track(print, camera, renderer.domElement, view, width, height, 0.017);
    return { print, distance, live: Boolean(ready && !failed) };
  }
  return { compose, prepare };
}
