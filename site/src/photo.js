import * as T from 'three';
import { light } from './studio.js';
import { photoSize, photoTilt } from './flight.js';
import { fly, track } from './projection.js';
import { ease, mix } from './direction.js';

const maxHeight = 1.78;
const coverRatio = 1080 / 1617;
const dimensions = (image, aspect) =>
  photoSize(image ? image.naturalWidth / image.naturalHeight : coverRatio, aspect);

// Even a landscape and a portrait share one apparent height at the cut.
function framing(album, aspect) {
  const size = dimensions(album.images[album.index], aspect);
  if (album.shake) {
    const other = album.index === album.source ? album.target : album.source;
    const { height } = dimensions(album.images[other], aspect);
    size.height = mix(size.height, Math.min(height, size.height), album.shake.speed);
  }
  // Align the top edges on the wall and limit the footprint of wide prints.
  size.wallHeight = Math.min(maxHeight, 1.7 / size.width);
  return size;
}

function emulsion(uniforms) {
  return new T.ShaderMaterial({
    uniforms,
    transparent: true,
    vertexShader: `
      varying vec2 st;
      varying float front;
      void main(){
        st=uv;
        front=normal.z;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      uniform sampler2D picture;
      uniform float width, border, focus, over, quiet, intensity, glint, speed;
      varying vec2 st;
      varying float front;
      float hash(vec2 p){
        vec3 q = fract(vec3(p.xyx)*.1031);
        q += dot(q, q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      void main() {
        if(front<.5) {
          gl_FragColor=vec4(.92,.84,.71,1.);
          return;
        }
        vec2 size=vec2(width,1.);
        vec2 uv=(st*size-border)/(size-2.*border);
        vec2 edge=min(st,1.-st)*size;
        float d=min(edge.x,edge.y)-border;
        float aa=fwidth(d);
        vec3 paper=mix(vec3(.91,.825,.684),vec3(1.,.969,.893),focus);
        paper+=.046*(hash(floor(st*1800.))-.5);
        vec3 ink=texture2D(picture,uv).rgb;
        if(speed>0.) {
          vec2 drag=vec2(.015,-.002)*speed;
          ink=(ink*2.+texture2D(picture,uv+drag).rgb+texture2D(picture,uv-drag).rgb+
              texture2D(picture,uv+2.*drag).rgb+texture2D(picture,uv-2.*drag).rgb)/6.;
        }
        vec3 c=mix(paper,ink,smoothstep(-aa*.5,aa*.5,d));
        c*=mix(vec3(1.,.949,.865)*intensity*(1.-quiet),vec3(1.),focus);
        c+=.075*over;
        // A narrow reflection crosses the glossy paper on the fast stroke.
        float beam=st.x-.5+.22*(st.y-.5)-glint*.87;
        c+=vec3(1.,.91,.73)*speed*(.08+.33*exp(-beam*beam*40.));
        gl_FragColor=vec4(c,1.);
      }`,
  });
}

export function makePhoto(renderer, scene, camera, { mount, shadow }) {
  const uniforms = {
    picture: { value: null },
    width: { value: 1 },
    border: { value: 0 },
    focus: { value: 0 },
    over: { value: 0 },
    speed: { value: 0 },
    glint: { value: 0 },
    quiet: light.quiet,
    intensity: light.intensity,
  };
  const print = new T.Mesh(new T.BoxGeometry(1, 1, 0.006), emulsion(uniforms));
  scene.add(print);
  const textures = new Map();
  function texture(image) {
    if (!image) return null;
    if (!textures.has(image)) {
      const tex = new T.Texture(image);
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      textures.set(image, tex);
    }
    return textures.get(image);
  }
  return function compose(view) {
    const { album, hover, motion, progress } = view;
    const { images, index, shake } = album;
    const { width, height, border, wallHeight } = framing(album, camera.aspect);
    const offset = (maxHeight - wallHeight) / 2;
    const paperHeight = mix(wallHeight, maxHeight, motion.sweep);
    const { yaw, pitch } = photoTilt(view);
    const u = uniforms;
    u.picture.value = texture(images[index]);
    u.width.value = width;
    u.border.value = border;
    u.focus.value = motion.focus;
    u.over.value = hover;
    u.speed.value = shake?.speed ?? 0;
    u.glint.value = shake?.glint ?? 0;
    shadow.scale.set(wallHeight * width + 0.016, wallHeight + 0.016, 1);
    shadow.position.y = offset - 0.044;
    shadow.material.opacity = 0.62 * (1 - ease(0, 0.18, progress));
    print.visible = !!images[index];
    shadow.visible = print.visible;
    print.layers.set(motion.focus ? 1 : 0);
    print.position.set(0, offset, 0).applyQuaternion(mount.quaternion).add(mount.position);
    print.position.z += 0.049 + 0.082 * hover + 0.26 * motion.lift;
    print.quaternion.copy(mount.quaternion);
    print.rotateX(-0.052 * hover);
    print.scale.set(paperHeight * width, paperHeight, 1);
    const distance = fly(print, camera, view, paperHeight / 2, height);
    if (shake) {
      // Upload the next texture ahead of the fast stroke.
      if (index !== album.target && !textures.has(images[album.target]))
        renderer.initTexture(texture(images[album.target]));
      print.translateX(shake.x * paperHeight * width);
      print.translateY(shake.y * paperHeight);
      print.scale.multiplyScalar(shake.scale);
      print.rotateZ(shake.roll * Math.min(1, width));
      print.rotateX(shake.pitch);
      print.rotateY(shake.yaw);
    }
    print.rotateY(yaw);
    print.rotateX(pitch);
    if (!shake) track(print, camera, renderer.domElement, view, 1, 1, 0.003);
    return { print, distance };
  };
}

// Without WebGL the same viewer drives a full-resolution CSS print.
export function flatPhoto(button, view) {
  if (!view.available) return;
  const { album, motion: m } = view;
  const { shake } = album;
  const img = album.images[album.index];
  if (!img) return;
  const { width, height, border, wallHeight } = framing(album, innerWidth / innerHeight);
  const { yaw, pitch } = photoTilt(view);
  const h = mix(
    (Math.min(innerWidth * 0.22, innerHeight * 0.21) * wallHeight) / maxHeight,
    height * innerHeight,
    m.sweep
  );
  const w = h * width;
  const left = innerWidth * mix(0.2, 0.5, m.sweep) - w / 2 + (shake?.x ?? 0) * w;
  const top = innerHeight * mix(0.24, 0.5, m.sweep) - h / 2 - (shake?.y ?? 0) * h;
  if (!shake) view.updateBounds(left, top, left + w, top + h);
  const turn = shake
    ? `scale(${shake.scale}) rotate(${-shake.roll * Math.min(1, width)}rad) rotateX(${-shake.pitch}rad) rotateY(${shake.yaw}rad)`
    : `rotate(${-0.105 * (1 - m.align) + m.roll}rad)`;
  Object.assign(button.style, {
    width: w + 'px',
    height: h + 'px',
    borderWidth: h * border + 'px',
    backgroundImage: 'url(' + img.src + ')',
    transform: `translate3d(${left}px,${top}px,0) perspective(${Math.max(900, h * 2)}px) ${turn} rotateY(${yaw}rad) rotateX(${-pitch}rad)`,
  });
}
