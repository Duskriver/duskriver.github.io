import { NodeMaterial } from 'three/webgpu';
import { Fn, positionGeometry, screenCoordinate, screenSize, vec2, vec4, fract, dot } from 'three/tsl';

// The original palette is authored in display values. Emit it directly in
// both backends, including when a pass is captured into a render target.
export function surface(fragment, options = {}) {
  const material = new NodeMaterial();
  material.fragmentNode = Fn(fragment)();
  return Object.assign(material, options);
}

export function fullscreen(fragment) {
  return surface(fragment, {
    vertexNode: vec4(positionGeometry.xy, 0, 1),
    depthTest: false,
    depthWrite: false,
  });
}

// TSL uses top-left screen coordinates. The film grain uses the lower left.
export const pixel = vec2(screenCoordinate.x, screenSize.y.sub(screenCoordinate.y));
export const grain = Fn(
  ([p]) => {
    const q = fract(p.xyx.mul(0.1031)).toVar();
    q.addAssign(dot(q, q.yzx.add(33.33)));
    return fract(q.x.add(q.y).mul(q.z));
  },
  { p: 'vec2', return: 'float' }
);
