import { abs, dot, log2, max, min, screenUV, sqrt, texture, uniform, vec2, vec3, vec4, mix } from 'three/tsl';
import { fullscreen } from './materials.js';
import * as T from 'three/webgpu';

// Render the set and the print separately only during the shot. Sampling
// the room's colour pyramid prevents the out-of-focus set from bleeding
// over the sharp edges of the moving card.
export function makeAperture(renderer, scene, camera) {
  const room = new T.RenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const pixels = uniform(new T.Vector2());
  const tilt = uniform(new T.Vector2());
  const distanceToPrint = uniform(1),
    iris = uniform(0);
  const color = texture(room.texture);
  const depth = texture(room.depthTexture);
  const screen = new T.Scene();
  const lens = new T.OrthographicCamera();
  const quad = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    fullscreen(() => {
      const { near, far } = camera;
      const z = depth.sample(screenUV).x;
      const d = z
        .mul(near - far)
        .add(far)
        .reciprocal()
        .mul(near * far);
      const uv = screenUV.flipY().sub(0.5);
      const plane = distanceToPrint.mul(dot(tilt, uv).mul(0.37).add(1));
      const coc = abs(plane.div(d).oneMinus()).saturate();
      const radius = iris.mul(min(pixels.x, pixels.y)).mul(coc.mul(0.034).add(0.009));
      const level = log2(max(1, radius.mul(0.48)));
      const delta = radius.div(pixels);
      const sum = vec3(0).toVar();
      // The same twelve taps in bottom-left coordinates on both backends.
      let x = 1,
        y = 0;
      for (let i = 0; i < 12; i++) {
        const offset = vec2(x, -y)
          .mul(Math.sqrt((i + 0.5) / 12))
          .mul(delta);
        const tap = color.sample(screenUV.add(offset)).level(level).rgb;
        sum.addAssign(tap.mul(tap));
        [x, y] = [-0.73737 * x - 0.67549 * y, 0.67549 * x - 0.73737 * y];
      }
      const c = sqrt(sum.div(12));
      const dusk = c
        .mul(vec3(0.48, 0.52, 0.66))
        .add(vec3(0.011, 0.017, 0.041))
        .mul(dot(uv, uv).mul(0.71).oneMinus());
      return vec4(mix(c, dusk, iris), 1);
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
    pixels.value.set(w, h);
    tilt.value.set(lookX, -lookY);
    iris.value = motion.focus;
    distanceToPrint.value = distance;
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
