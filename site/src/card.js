import * as T from 'three';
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
  return new T.ShaderMaterial({
    uniforms: {
      cover: { value: cover },
      live: { value: cover },
      ink: { value: null },
      reveal: { value: 0 },
      focus: { value: 0 },
      over: { value: 0 },
      seconds: { value: 0 },
      turn: { value: new T.Vector2() },
      extent: { value: new T.Vector2(width, height) },
      margins: { value: new T.Vector2(margin, caption) },
      quiet: light.quiet,
      intensity: light.intensity,
    },
    vertexShader: `
      varying vec3 n, local;
      void main() {
        n=normalMatrix*normal;
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform sampler2D cover,live,ink;
      uniform vec2 extent, margins, turn;
      uniform float reveal,focus,over,seconds,quiet,intensity;
      varying vec3 n,local;
      float grain(vec2 p) {
        vec3 p3=fract(vec3(p.xyx)*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z)-.5;
      }
      float glint(vec2 p) {
        vec2 rays=abs(p);
        return exp(-18.*length(p))*.42+exp(-min(rays.x,rays.y)*295.-max(rays.x,rays.y)*23.);
      }
      void main() {
        vec2 uv=local.xy/extent.x+vec2(.5,.5*extent.y/extent.x);
        float border=margins.x, foot=margins.y;
        vec2 size=vec2(1.-2.*border,extent.y/extent.x-foot-border);
        vec2 st=(uv-vec2(border,foot))/size;
        vec2 edge=min(st,1.-st)*size;
        float d=min(edge.x,edge.y);
        float aa=max(fwidth(d),.0001);
        float printed=smoothstep(-.48*aa,.48*aa,d);
        vec3 normalEye=normalize(n);
        float light=.89+.18*dot(normalEye,normalize(vec3(-.62,.84,.64)));
        float fiber=grain(floor(uv*1600.))+.36*grain(floor(uv*520.));
        float gleam=uv.x+.38*uv.y-.75+.94*turn.x+.24*turn.y+1.75*(.5-focus);
        float shine=exp(-gleam*gleam*21.);
        vec3 paper=mix(vec3(.96,.884,.742),vec3(1.,.962,.876),focus);
        paper*=light*(.79+.21*smoothstep(.0,.14,uv.y)+.21*focus*(1.-smoothstep(.0,.14,uv.y)));
        paper+=.055*fiber+.043*shine;
        float stamp=texture2D(ink,vec2(uv.x,uv.y/foot)).a;
        vec3 foil=mix(vec3(.36,.21,.106),vec3(.79,.53,.21),.09+shine*.83);
        paper=mix(paper,foil,stamp);
        paper=mix(paper,foil,.52*(1.-smoothstep(.0005,.0016+aa,abs(d+.0055))));
        vec3 picture=mix(texture2D(cover,st).rgb,texture2D(live,st).rgb,reveal);
        picture*=1.+.28*(1.-focus)+.17*over;
        float sparkle=pow(.5+.5*sin(seconds*2.58),4.);
        float star=glint((st-vec2(.558,.384))*size);
        picture+=vec3(1.,.8,.51)*star*(.36+.96*sparkle+over)*(1.-focus);
        vec3 color=mix(paper,picture,printed);
        color+=vec3(1.,.936,.76)*(.048+.088*over)*shine*(.47+.53*st.y);
        color+=.16*pow(1.-max(0.,normalEye.z),3.);
        gl_FragColor=vec4(color*mix(intensity*(1.-quiet*(1.-.64*over)),1.,focus),1.);
      }`,
  });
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
    renderer.extensions.has('EXT_color_buffer_float') ||
    renderer.extensions.has('EXT_color_buffer_half_float');

  // Hover warms up the full cover. Only an actual open needs the star field.
  let coverRequested = false;
  function prepare(open) {
    if (!coverRequested) {
      coverRequested = true;
      fullPoster().then((src) => {
        new T.TextureLoader().load(src, (tex) => {
          tex.anisotropy = 4;
          const preview = uniforms.cover.value;
          uniforms.cover.value = tex;
          if (uniforms.live.value === preview) uniforms.live.value = tex;
          preview.dispose();
          invalidate();
        }, undefined, () => { coverRequested = false; });
      });
    }
    if (!open || !supported || loading || night || failed) return;
    loading = true;
    loadNight()
      .then((data) => developNight(renderer, data))
      .then((result) => {
        night = result;
        uniforms.live.value = night.texture;
        invalidate();
      })
      .catch((error) => {
        console.warn('Keeping the printed cover.', error);
        loading = false;
      });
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
          uniforms.live.value = uniforms.cover.value;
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
