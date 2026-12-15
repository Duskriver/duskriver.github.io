import * as T from 'three';

// Render the set and the print separately only during the shot. Sampling
// the room's colour pyramid prevents the out-of-focus set from bleeding
// over the sharp edges of the moving card.
export function makeAperture(renderer, scene, camera) {
  const room = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const uniforms = {
    room: { value: room.texture },
    depth: { value: room.depthTexture },
    clip: { value: new T.Vector2(camera.near, camera.far) },
    pixels: { value: new T.Vector2() },
    tilt: { value: new T.Vector2() },
    distanceToPrint: { value: 1 },
    iris: { value: 0 },
  };
  const screen = new T.Scene();
  const lens = new T.Camera();
  const quad = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D room,depth;
        uniform vec2 clip, pixels, tilt;
        uniform float iris, distanceToPrint;
        void main() {
          float z=texture2D(depth,vUv).x;
          float d=clip.x*clip.y / (clip.y-z*(clip.y-clip.x));
          vec2 uv=vUv-.5;
          float plane=distanceToPrint*(1.+.37*dot(tilt,uv));
          float coc=clamp(abs(1.-plane/d),0.,1.);
          float radius=iris*min(pixels.x,pixels.y)*(.009+.034*coc);
          float level=max(0.,log2(max(1.,radius*.48)));
          vec2 delta=radius/pixels;
          vec2 spin=vec2(1.,0.);
          vec3 sum=vec3(0.);
          // Give bright points extra weight across the soft circular aperture.
          for(int i=0;i<12;i++){
            vec2 pos=spin*sqrt((float(i)+.5)/12.);
            vec3 color=textureLod(room,vUv+pos*delta,level).rgb;
            sum+=color*color;
            spin=mat2(-.73737,.67549,-.67549,-.73737)*spin;
          }
          vec3 c=sqrt(sum/12.);
          vec3 dusk=c*vec3(.48,.52,.66)+vec3(.011,.017,.041);
          dusk*=1.-.71*dot(uv,uv);
          gl_FragColor=vec4(mix(c,dusk,iris),1.);
        }`,
    })
  );
  quad.frustumCulled = false;
  screen.add(quad);
  let previous = '';
  return function expose(print, state, distance) {
    const { motion, lookX, lookY, progress } = state;
    // While the paper is sliding out, the front lip of the groove must
    // still occlude its lower edge. Leave the depth test intact until clear.
    print.layers.set(motion.focus ? 1 : 0);
    if (!motion.focus) {
      previous = '';
      renderer.render(scene, camera);
      return;
    }
    const { width, height } = renderer.domElement;
    const scale = Math.min(1, Math.sqrt(1550000 / (width * height)));
    const w = Math.round(width * scale),
      h = Math.round(height * scale);
    room.setSize(w, h);
    uniforms.pixels.value.set(w, h);
    uniforms.tilt.value.set(lookX, -lookY);
    uniforms.iris.value = motion.focus;
    uniforms.distanceToPrint.value = distance;
    // Reuse the blurred set when only the stars are moving.
    const key = [w, h, lookX, lookY].join('|');
    if (progress < 1 || previous !== key) {
      renderer.setRenderTarget(room);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      previous = progress === 1 ? key : '';
    }
    renderer.render(screen, lens);
    renderer.autoClear = false;
    camera.layers.set(1);
    renderer.render(scene, camera);
    camera.layers.set(0);
    renderer.autoClear = true;
  };
}
