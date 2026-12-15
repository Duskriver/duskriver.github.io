// 星河之下 · Christmas Night. Original artwork credited to oexya in the supplied page.
// Its sorted ellipsoids, motion and HDR bloom share the portfolio's WebGL context.
import * as THREE from 'three';

const F = 1900,
  oy = 1950,
  ox = 824;
const span = 2470,
  homeY = 1454;
export const aspect = 0.74;

// One deferred script also works when the static site is opened from file://.
export function loadNight() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'assets/night-data.js';
    script.onload = () => {
      const data = window.duskriverNight;
      delete window.duskriverNight;
      script.remove();
      if (data) resolve(data);
      else reject(Error('Missing star field'));
    };
    script.onerror = () => {
      script.remove();
      reject(Error('Could not load star field'));
    };
    document.head.append(script);
  });
}

async function decode(data) {
  let bytes;
  if (Uint8Array.fromBase64) bytes = Uint8Array.fromBase64(data);
  else {
    const raw = atob(data);
    bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  }
  if (!bytes.length || bytes.length % 16) throw Error('Invalid star field');
  const count = bytes.length / 16;
  const words = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const { sin, cos } = Math;
  const scales = Float32Array.from({ length: 256 }, (_, i) => 2 ** ((i - 48) / 24));

  // A packed atom stores its centre in reference-camera ray coordinates,
  // two tangent scales, orientation, slopes, radial thickness and radiance.
  // It expands once into a world centre and the six entries of Σ = M Mᵀ.
  // Image coordinates are a compact position encoding. There is no image texture.
  const pos = new Float32Array(count * 3),
    meta = new Float32Array(count * 2);
  const ca = new Float32Array(count * 3),
    cb = new Float32Array(count * 3);
  const rgba = new Float32Array(count * 4);
  // Spread the one-time unpack across frames so a cold tap can lift off
  // immediately, including on devices that never send a hover event.
  for (let i = 0; i < count; i++) {
    if (i % 32768 === 0) await new Promise(requestAnimationFrame);
    const k = i * 16,
      j = i * 3,
      b = k + 12;
    const u = words.getUint16(k, true) / 16 - 1200 + 0.5 - ox;
    const v = oy - (words.getUint16(k + 2, true) / 16 - 512 + 0.5);
    const e = words.getUint16(k + 4, true);
    const d = e <= 48000 ? e / 32000 : 1.5 + (e - 48000) / 913;
    pos[j] = u * d;
    pos[j + 1] = v * d;
    pos[j + 2] = F * (1 - d);
    const sx = scales[bytes[k + 6]] * d,
      sy = scales[bytes[k + 7]] * d,
      sz = scales[bytes[k + 11]] * d;
    const rot = (bytes[k + 8] * Math.PI) / 256,
      c = cos(rot),
      s = sin(rot);
    const a = (bytes[k + 9] - 128) / 27,
      h = (bytes[k + 10] - 128) / 27;
    const z0 = -(a * c + h * s) * sx,
      z1 = -(-a * s + h * c) * sy,
      z2 = -sz;
    const x0 = c * sx - (u / F) * z0,
      x1 = -s * sy - (u / F) * z1,
      x2 = (-u / F) * z2;
    const y0 = -s * sx - (v / F) * z0,
      y1 = -c * sy - (v / F) * z1,
      y2 = (-v / F) * z2;
    ca[j] = x0 * x0 + x1 * x1 + x2 * x2;
    ca[j + 1] = x0 * y0 + x1 * y1 + x2 * y2;
    ca[j + 2] = x0 * z0 + x1 * z1 + x2 * z2;
    cb[j] = y0 * y0 + y1 * y1 + y2 * y2;
    cb[j + 1] = y0 * z0 + y1 * z1 + y2 * z2;
    cb[j + 2] = z0 * z0 + z1 * z1 + z2 * z2;
    const packed = bytes[k + 15],
      code = packed & 15,
      kind = packed >> 4;
    const alpha = code > 7 ? (code - 7) * (0.961 / 8) : 0;
    // Emission and absorption share one premultiplied blend equation.
    const factor = alpha ? alpha / (0.88 * 255) : 2 ** (code - 5) / 255;
    const zero = alpha ? 0 : 128;
    rgba[4 * i] = (bytes[b] - zero) * factor;
    rgba[4 * i + 1] = (bytes[b + 1] - zero) * factor;
    rgba[4 * i + 2] = (bytes[b + 2] - zero) * factor;
    rgba[4 * i + 3] = alpha;
    meta[2 * i] = kind;
    meta[2 * i + 1] = (Math.imul(i, 0x62a9d9ed) >>> 0) / 4294967296;
  }
  return { pos, ca, cb, rgba, meta };
}

const splatVertex = `
attribute vec3 center;
attribute vec3 covA;
attribute vec3 covB;
attribute vec4 radiance;
attribute vec2 detail;
uniform float seconds, aperture;
uniform vec2 viewportPx;
varying vec2 offset;
varying vec4 color;
const float PI = 3.14159265359;
float ribbon(float u){
  return 930.-97.*u-203.*sin(6.2831853*u+.12)*sin(PI*u)-58.*sin(PI*u);
}
float twinkle(float t,float seed){
  float phase=seed*319.4;
  float breath=.82+.54*sin(t*(1.6+seed*2.65)+phase)+.26*sin(t*5.4+seed*73.);
  float glint=pow(.5+.5*sin(t*(.91+seed*.81)+seed*167.3),18.);
  return max(.14,breath)+1.82*glint;
}
void main() {
  float kind=detail.x, seed=detail.y;
  float t=seconds, wave=seed*6.2831853;
  vec3 p=center;
  float depthFactor=1.0-p.z/1900.;
  float gain=1.0, turn=0.0;
  vec4 pigment=radiance;
  mat3 R=mat3(1.);
  if (kind<2.5 || (kind>13.5&&kind<14.5)) {
    // Orbital motion. The disc drifts through a more distant shell.
    // The time-dependent shear is bounded to keep the arms intact.
    vec2 axis=vec2(9.5,863.5)*depthFactor;
    vec2 r=p.xy-axis;
    float dist=length(r)/depthFactor;
    float inner=1.-smoothstep(40.,870.,dist);
    turn=t*.022+inner*(.115*sin(.114*t)+.051*sin(.185*t));
    if(kind>13.5){
      turn=.075*sin(.077*t)+.038*sin(.093*t);
      float footprint=(covA.x+covB.x)/(depthFactor*depthFactor);
      float point=(1.-smoothstep(18.,68.,footprint))*smoothstep(.058,.20,max(max(pigment.r,pigment.g),pigment.b));
      gain=mix(1.,twinkle(t,seed),point);
    }else if(kind>1.5){
      // Dust flows faster through each arm. Fade at the end of each orbit segment.
      float k=fract(seed*73.4+t*(.069+.073*seed));
      turn+=(k-.5)*(.36+inner*.47);
      r*=1.+.095*(.5-k);
      gain=pow(max(0.,sin(PI*k)),1.45)*(.86+twinkle(t,seed)*.73);
    }else if(kind>.5){
      gain=twinkle(t,seed);
    }
    float c=cos(turn),s=sin(turn);
    R=mat3(c,s,0.,-s,c,0.,0.,0.,1.);
    p.xy=axis+(R*vec3(r,0.)).xy;
  } else if(kind<3.5) {
    gain+=.115*sin(t*.95+p.y*.006);
  } else if(kind>8.5 && kind<9.5) {
    gain=1.12+.58*sin(t*2.31+p.y*.163)+.30*cos(t*3.1+p.x*.35);
  } else if(kind>10.5 && kind<11.5) {
    float k=fract(seed*83.+t*(.057+.079*seed));
    p.y+=(k-.5)*107.;
    p.x+=sin(wave*97.+k*4.2)*13.+k*11.;
    gain=pow(max(0.,sin(PI*k)),1.45)*(.56+.25*sin(t*2.9+wave)+twinkle(t,seed)*.41);
  } else if(kind>11.5 && kind<12.5) {
    gain=.34+2.*pow(max(0.,sin(wave*19.+t*(1.36+1.46*seed))),4.);
  } else if(kind>12.5 && kind<13.5) {
    float k=fract(seed*125.+t*(.042+seed*.062));
    p.y-=(k-.5)*320.*depthFactor;
    p.x+=(sin(k*5.6+wave)*37.+k*41.)*depthFactor;
    gain=pow(max(0.,sin(k*PI)),1.8)*(.61+.33*sin(wave+t*1.88));
  } else if(kind>14.5 && depthFactor>9.5){
    // Each meteor appears briefly, with a trail that fades from the head back.
    float id=floor(depthFactor+.5)-10.;
    vec2 start=id<.5?vec2(540,794):id<1.5?vec2(1647,1004):vec2(1390,677);
    vec2 run=id<.5?vec2(-541,375):id<1.5?vec2(-617,277):vec2(-570,395);
    float lag=clamp((p.x/depthFactor+823.5)/1000.,0.,1.);
    float f=(mod(t+37.-(id<.5?2.9:id<1.5?15.1:29.4),37.)-lag*.56)/1.55;
    if(f<=0.||f>=1.){
      gl_Position=vec4(2.,2.,2.,1.);color=vec4(0.);offset=vec2(0.);return;
    }
    vec2 trail=start+run*f;
    p.xy=vec2(trail.x-823.5,1949.5-trail.y)*depthFactor;
    gain=pow(max(sin(f*PI),0.),1.4)*(1.-smoothstep(.61,.99,f+lag*.30));
  } else if(kind>14.5) {
    // The path starts at the tree's star and curves up into the galaxy.
    float u0=clamp((p.y/depthFactor-209.5)/654.,0.,1.);
    float u=fract(u0+t*(.034+.057*seed));
    float d=1./mix(.907,.124,u);
    float spread0=4.+46.*pow(u0,.64);
    float spread=4.+46.*pow(u,.64);
    float across=(p.x/depthFactor+823.5-ribbon(u0))/spread0;
    float dx=across*(spread*.94)+sin(u*15.+seed*131.+t*.43)*spread*.47;
    float x=ribbon(u)-823.5+dx+sin(t*.53+u*11.)*22.*sin(PI*u);
    float y=209.5+u*654.+sin(u*9.+wave*3.)*spread*.42;
    p=vec3(vec2(x,y)*d,1900.*(1.-d));
    R*=d/depthFactor;
    gain=(.72+.84*twinkle(t,seed))*smoothstep(0.,.077,u)*(1.-smoothstep(.41,1.,u));
    vec3 hue=mix(mix(vec3(1.,.55,.20),vec3(1.,.93,.73),fract(seed*19.)),
                 mix(vec3(.52,.82,1.),vec3(1.,.68,.95),fract(seed*37.)),smoothstep(.25,.85,u));
    pigment.rgb=hue*max(max(pigment.r,pigment.g),pigment.b);
  }
  vec3 eye=(modelViewMatrix*vec4(p,1.)).xyz;
  float z=-eye.z;
  vec4 clip=projectionMatrix*vec4(eye,1.);
  float reach=4.6*max(projectionMatrix[0][0],projectionMatrix[1][1])*sqrt(covA.x+covB.x+covB.z);
  if(z<1.||any(greaterThan(abs(clip.xy),vec2(1.012*z+reach)))){
    gl_Position=vec4(2.,2.,2.,1.); color=vec4(0.); offset=vec2(0.); return;
  }
  mat3 C=mat3(covA.x,covA.y,covA.z,
              covA.y,covB.x,covB.y,
              covA.z,covB.y,covB.z);
  // Project a general 3D covariance with the perspective Jacobian.
  float scale=.5*viewportPx.y*projectionMatrix[1][1]/z;
  mat3 viewR=mat3(modelViewMatrix)*R;
  vec3 jx=(vec3(1.,0.,eye.x/z)*scale)*viewR;
  vec3 jy=(vec3(0.,1.,eye.y/z)*scale)*viewR;
  float a=dot(jx,C*jx);
  float b=dot(jx,C*jy);
  float d=dot(jy,C*jy);
  float determinant=max(1.e-11,a*d-b*b);
  // Pixel footprint, compensated so subpixel stars retain their energy.
  float blur=radiance.a>0.?.083:.124;
  // Keep the deer, tree and bright galactic core in focus. Far light
  // and nearby snow soften towards the receding edge as the card banks.
  float coc = abs(1. - 1. / max(depthFactor,.35)) * aperture * viewportPx.y * .00078;
  blur += coc*coc*smoothstep(.16,.96,length(clip.xy/z));
  a+=blur; d+=blur;
  gain*=sqrt(determinant/max(1.e-10,a*d-b*b));
  float mid=.5*(a+d), leg=length(vec2(.5*(a-d),b));
  float lambda=mid+leg, minor=max(blur,mid-leg);
  vec2 major=abs(b)>.000001?normalize(a>d?vec2(lambda-d,b):vec2(b,lambda-a)):(a>d?vec2(1,0):vec2(0,1));
  offset=position.xy*3.16;
  vec2 px=major*(sqrt(lambda)*offset.x)+vec2(-major.y,major.x)*(sqrt(minor)*offset.y);
  color=pigment*gain;
  gl_Position=clip;
  gl_Position.xy+=px*2.*clip.w/viewportPx;
}`;
const splatFragment = `
varying vec2 offset;
varying vec4 color;
void main(){
  float d=dot(offset,offset);
  if(d>10.)discard;
  gl_FragColor=color*exp(-.5*d);
}`;
const finishVertex = `
varying vec2 vUv;
void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`;
// Threshold before downsampling so even one-pixel stars scatter light.
const bloomFragment = `
uniform sampler2D from;
uniform vec2 stepPx;
uniform float first;
varying vec2 vUv;
vec3 tap(vec2 dx){
  vec3 c=texture2D(from,vUv+dx*stepPx).rgb;
  if(first>.5){
    float brightness=max(c.r,max(c.g,c.b));
    c=max(c,0.)*smoothstep(.20,.78,brightness);
    c/=1.+1.52*max(0.,brightness-.80);
  }
  return c;
}
void main(){
  vec3 s=tap(vec2(-1.,-1.))+tap(vec2(1.,-1.))+tap(vec2(1.,1.))+tap(vec2(-1.,1.));
  gl_FragColor=vec4(s*.25,1.);
}`;
const finishFragment = `
uniform sampler2D picture;
uniform sampler2D tight;
uniform sampler2D mediumGlow;
uniform sampler2D wide;
uniform vec2 viewportPx;
uniform float grain;
varying vec2 vUv;
float noise(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  p3+=dot(p3,p3.yzx+19.19);
  return fract((p3.x+p3.y)*p3.z);
}
vec3 scene(vec2 uv) {
  vec4 layer=texture2D(picture,uv);
  return layer.rgb+(1.-layer.a)*vec3(10.,12.,32.)/255.;
}
vec3 soft(sampler2D img,vec2 delta){
  return .25*(texture2D(img,vUv+delta).rgb+texture2D(img,vUv-delta).rgb+
              texture2D(img,vUv+vec2(-delta.x,delta.y)).rgb+
              texture2D(img,vUv+vec2(delta.x,-delta.y)).rgb);
}
void main(){
  vec2 texel=1./viewportPx;
  vec3 c=scene(vUv);
  vec3 mist=soft(tight,2.41*texel)*.26+soft(mediumGlow,8.2*texel)*.32+
            soft(wide,27.5*texel)*.42;
  float m=max(mist.r,max(mist.g,mist.b));
  vec3 flash=mist*(1.32/(1.+m*3.8));
  vec3 scatter=mix(vec3(.74,.97,1.35),vec3(1.24,.77,.52),smoothstep(-.03,.071,mist.r-mist.b));
  c+=max(vec3(0.),1.-c*1.08)*flash*scatter;
  c=max(vec3(0.),c);
  // Retain warm highlight detail and a few clear diamond-white points.
  vec3 excess=max(c-.87,0.);
  c=min(c,.87)+.147*(1.-exp(-excess*11.0));
  vec2 p=gl_FragCoord.xy;
  float n=noise(p)+noise(p+117.49)-1.;
  vec3 tint=vec3(noise(p+32.71),noise(p+63.21),noise(p+7.72))-.5;
  c+=(n*.021+tint*.018)*grain;
  c*=1.-.16*smoothstep(.60,1.39,length(2.*vUv-1.));
  gl_FragColor=vec4(c,1.);
}`;

export async function developNight(renderer, data) {
  const cloud = await decode(data),
    count = cloud.pos.length / 3;
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(45, 1, 1, 60000);
  const resolution = new THREE.Vector2();
  const uniforms = { viewportPx: { value: resolution }, seconds: { value: 0 }, aperture: { value: 0 } };
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.instanceCount = count;
  for (const [name, key, n] of [
    ['center', 'pos', 3],
    ['covA', 'ca', 3],
    ['covB', 'cb', 3],
    ['radiance', 'rgba', 4],
    ['detail', 'meta', 2],
  ]) {
    geometry.setAttribute(name, new THREE.InstancedBufferAttribute(cloud[key], n));
  }
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: splatVertex,
    fragmentShader: splatFragment,
    transparent: true,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const model = new THREE.Mesh(geometry, material);
  model.frustumCulled = false;
  scene.add(model);
  const hdr = new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    generateMipmaps: false,
  });
  const pass = new THREE.Scene(),
    passthrough = new THREE.Camera();
  const levels = Array.from(
    { length: 6 },
    () =>
      new THREE.WebGLRenderTarget(1, 1, {
        type: THREE.HalfFloatType,
        depthBuffer: false,
        stencilBuffer: false,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        generateMipmaps: false,
      })
  );
  const blur = new THREE.Scene();
  const blurU = { from: { value: hdr.texture }, stepPx: { value: new THREE.Vector2() }, first: { value: 1 } };
  const filter = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: blurU,
      vertexShader: finishVertex,
      fragmentShader: bloomFragment,
      blending: THREE.NoBlending,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    })
  );
  filter.frustumCulled = false;
  blur.add(filter);
  const out = {
    picture: { value: hdr.texture },
    viewportPx: { value: resolution },
    grain: { value: 1 },
    tight: { value: levels[1].texture },
    mediumGlow: { value: levels[3].texture },
    wide: { value: levels[5].texture },
  };
  const finish = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: out,
      vertexShader: finishVertex,
      fragmentShader: finishFragment,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false,
    })
  );
  finish.frustumCulled = false;
  pass.add(finish);

  const photo = new THREE.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
  });
  function resize(h) {
    if (h === photo.height) return;
    const w = Math.round(h * aspect);
    resolution.set(w, h);
    photo.setSize(w, h);
    hdr.setSize(w, h);
    for (let i = 0; i < levels.length; i++) {
      const step = 2 ** (i + 1);
      levels[i].setSize(Math.max(1, Math.round(w / step)), Math.max(1, Math.round(h / step)));
    }

    out.grain.value = THREE.MathUtils.clamp(w / 1120, 0.74, 1.19);
  }

  function draw(height, time, lookX, lookY, zoom) {
    resize(height);
    const units = (height / span) * zoom;
    const camX = (lookX * 166 + Math.sin(0.138 * time) * 7.8 + Math.sin(0.258 * time) * 2.15) / zoom;
    const camY = (-lookY * 87 + Math.sin(0.114 * time) * 3.7) / zoom;
    const camZ = F * (1 - 0.138 * (1 - 1 / zoom));
    // Dolly towards the tree for a close-up. Compensate at the snow line,
    // keeping the galaxy free to move independently behind it.
    const px = camX * units,
      py = ((homeY - oy) / zoom - 56 * (1 - 1 / zoom) + camY) * units;
    const focal = camZ * units;
    uniforms.aperture.value = Math.hypot(lookX, lookY);
    const { x: w, y: h } = resolution;
    // Parallel-axis off-centre perspective. Translation and dolly preserve
    // depth ordering, so the stored far-to-near permutation remains exact.
    camera.position.set(camX, camY, camZ);
    camera.aspect = w / h;
    camera.fov = (2 * Math.atan(h / (2 * focal)) * 180) / Math.PI;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = (-2 * px) / w;
    camera.projectionMatrix.elements[9] = (-2 * py) / h;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    uniforms.seconds.value = time;
    renderer.setRenderTarget(hdr);
    renderer.render(scene, camera);
    let src = hdr;
    for (let i = 0; i < levels.length; i++) {
      blurU.from.value = src.texture;
      blurU.first.value = i === 0 ? 1 : 0;
      const step = i === 0 ? 0.5 : 0.731;
      blurU.stepPx.value.set(step / src.width, step / src.height);
      renderer.setRenderTarget(levels[i]);
      renderer.render(blur, passthrough);
      src = levels[i];
    }

    renderer.setRenderTarget(photo);
    renderer.render(pass, passthrough);
    renderer.setRenderTarget(null);
  }

  return { texture: photo.texture, draw };
}
