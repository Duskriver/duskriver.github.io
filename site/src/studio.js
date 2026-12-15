import * as THREE from 'three';

// Shared grain for the room, objects and glass. Shaders output display-ready colour.
const noise = `
float hash(vec2 p){
 vec3 p3 = fract(vec3(p.xyx) * .1031);
 p3 += dot(p3, p3.yzx + 33.33);
 return fract((p3.x + p3.y) * p3.z);
}
`;
const surfaceVertex = `
varying vec3 N, P;
varying vec2 texCoord;
void main() {
  P = (modelMatrix * vec4(position,1.)).xyz;
  N = mat3(modelMatrix)*normal;
  texCoord = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(P,1.);
}`;

export const light = {
  intensity: { value: 1 },
  warmth: { value: 1 },
  spill: { value: 0 },
  quiet: { value: 0 },
  disk: { value: new THREE.Vector3(4, 0, 3) },
};

export function plastic(texture) {
  return new THREE.ShaderMaterial({
    uniforms: { ...light, art: { value: texture || null } },
    vertexColors: true,
    defines: texture ? { PRINTED: 1 } : {},
    vertexShader:
      'varying vec3 base;\n' + surfaceVertex.replace('texCoord = uv;', 'base=color; texCoord = uv;'),
    fragmentShader:
      noise +
      `
    varying vec3 N, P, base;
    varying vec2 texCoord;
    uniform sampler2D art;
    uniform float intensity, warmth, spill, quiet;
    uniform vec3 disk;
    void main(){
      vec3 ink = base;
      #ifdef PRINTED
        vec4 print = texture2D(art,texCoord);
        if(print.a < .25) discard;
        ink *= print.rgb;
      #endif
      vec3 viewDir=normalize(cameraPosition-P);
      vec3 n=normalize(N);
      if(!gl_FrontFacing) n=-n;
      vec3 k=normalize(vec3(-3.7,6.8,6.4)-P);
      float key=max(0.,dot(n,k));
      vec3 rim=normalize(vec3(3.8,5.2,-2.6)-P);
      float edge=max(0.,dot(n,rim));
      float fresnel=pow(1.-max(0.,dot(n,viewDir)),3.);
      float fleck=hash(floor(gl_FragCoord.xy))-.5;
      float occl = smoothstep(-.18,.32,P.y);
      vec3 lightColor = mix(vec3(.95,.98,1.),vec3(1.,.941,.855),warmth);
      vec3 rimColor=mix(vec3(.56,.73,1.),vec3(1.,.85,.63),warmth);
      vec3 fill=vec3(.216,.223,.226) + .072*n.y + .079*n.z;
      vec3 diffuse=fill + key*lightColor*(.59+.21*smoothstep(0.,3.6,P.y)) + edge*rimColor*.52;
      float sideLight=pow(max(0.,dot(n,normalize(vec3(.65,.1,-1.)))),3.);
      vec3 outColor = ink*diffuse;
      outColor += (.02 + .075*key) * pow(max(0.,dot(n,normalize(k+viewDir))),16.)*lightColor;
      outColor += rimColor*(.36*pow(max(0.,dot(n,normalize(viewDir+rim))),23.)+.14*sideLight);
      outColor += fresnel*(.125*lightColor+.17*rimColor*edge);
      #ifdef DESK
        outColor*=1.-quiet;
      #endif
      outColor *= mix(.29,1.,occl);
      outColor += vec3(.6,.82,1.) * spill * .21 * exp(-2.*length(P-vec3(0.,2.32,1.45)));
      // The overhang and the crease at the base catch very little bounce light.
      if(P.z < 1.3 && P.y<.5 && abs(P.x)<1.34)
        outColor*=1.-.53*smoothstep(.17,.465,P.y);
      #ifdef FLOPPY
        // The lip shades the disk and its label as they enter the drive.
        outColor *= smoothstep(1.26,1.57,P.z);
      #else
        if(P.z<1.5 && P.z>1.43) {
          vec2 offset=(P.xy-disk.xy)*vec2(1.6,5.);
          float shadow=exp(-dot(offset,offset)-2.*abs(disk.z-1.68));
          outColor *= 1.-.53*shadow*smoothstep(1.43,1.48,P.z)*smoothstep(.78,1.1,disk.z);
        }
      #endif
      outColor *= intensity;
      outColor += fleck * (.016+.012*length(ink)) * min(1.,length(outColor)*2.1);
      gl_FragColor = vec4(outColor,1.);
    }`,
  });
}

// The desk and the plaster share a fixed light source. Patterns live in world
// space so the grain and the light through the blinds stay put as the lens moves.
const room =
  noise +
  `
  uniform float intensity, warmth, quiet;
  varying vec3 P;
  float field(vec2 p) {
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
  }
  float poolLight(vec2 p) { return exp(-dot(p,p)); }
  vec3 finish(vec3 c) {
    c=mix(c*vec3(.69,.89,1.11),c,warmth);
    return (c+.019*(hash(gl_FragCoord.xy)-.5))*intensity*(1.-.5*quiet);
  }
`;

export const wallZ = -3.35;

export function floor(scene, shadows) {
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(72, 36),
    new THREE.ShaderMaterial({
      uniforms: light,
      vertexShader: surfaceVertex,
      fragmentShader:
        room +
        `
        void main(){
          vec2 p=P.xy;
          float mottling=field(p*1.25)*.44+field(p*4.)*.25+field(p*21.)*.15+field(p*95.)*.16;
          vec3 plaster=vec3(.145,.224,.253)*(.83+.31*mottling);
          // Diffuse, oblique slats broken up by the shadows of the window frame.
          vec2 uv=vec2(p.x-.25*p.y,p.y-.32*p.x);
          float slat=.5+.5*sin(uv.y*9.8+.8);
          float frame=smoothstep(.025,.32,abs(uv.x+1.6));
          float window=smoothstep(-5.2,-2.1,uv.x)*smoothstep(-.9,.92,uv.y)*frame;
          float sky=poolLight((p-vec2(2.6,3.4))*vec2(.16,.30));
          float leaves=field(p*.98)+.42*field(p*3.15);
          vec3 c=plaster*(.72+.66*sky);
          c+=vec3(.39,.38,.29)*window*(.15+.78*slat)*sky*smoothstep(.14,.84,leaves);
          c*=1.-.58*poolLight((p-vec2(-.85,.74))*vec2(.43,.63));
          c*=.47+.53*smoothstep(-.1,1.4,p.y);
          c*=1.-.54*exp(-p.y*11.);
          gl_FragColor=vec4(finish(c),1.);
        }`,
    })
  );
  wall.position.set(0, 18, wallZ);
  scene.add(wall);

  const wood = new THREE.Mesh(
    new THREE.PlaneGeometry(72, 52),
    new THREE.ShaderMaterial({
      uniforms: { ...light, shadows },
      vertexShader: surfaceVertex,
      fragmentShader:
        room +
        `
        uniform sampler2D shadows;
        void main() {
          vec2 p=P.xz;
          float slow=field(p*vec2(.42,1.38));
          float v=p.y+.085*slow+.035*sin(.83*p.x+1.85*p.y);
          float board=floor((p.y+.24)*.93);
          float band=field(vec2(p.x*.68,v*6.));
          float px=fwidth(v);
          float fibres=mix(field(vec2(p.x*2.2,v*58.)),.5,smoothstep(.009,.039,px));
          float pores=mix(field(vec2(p.x*9.,v*183.)),.5,smoothstep(.003,.019,px));
          float rings=sin(92.*v+9.*band+3.*fibres);
          float grain=.17*slow+.3*band+.23*fibres+.19*pores+.14*hash(vec2(board,7.))+.052*rings;
          vec3 wood=mix(vec3(.265,.12,.067),vec3(.599,.373,.215),grain);
          float sky=poolLight((p-vec2(3.,.3))*vec2(.26,.47));
          vec3 c=wood*(vec3(.67,.72,.78)+.43*sky);
          c+=vec3(.117,.15,.17)*sky*(.5+.3*fibres);
          c*=.52+.48*smoothstep(-3.35,-1.25,p.y);
          c*=texture2D(shadows,vec2(p.x,-p.y)/14.+.5).rgb;
          gl_FragColor=vec4(finish(c),1.);
        }`,
    })
  );
  wood.rotation.x = -Math.PI / 2;
  wood.position.y = -0.003;
  scene.add(wood);
}

export function glassMaterial(display) {
  return new THREE.ShaderMaterial({
    uniforms: { ...light, art: { value: display }, signal: { value: 0 }, live: { value: 0 } },
    vertexShader: surfaceVertex,
    fragmentShader:
      noise +
      `
    varying vec3 N,P;
    varying vec2 texCoord;
    uniform sampler2D art;
    uniform float signal, live;
    void main(){
      vec2 uv=texCoord;
      vec2 off=uv*2.-1.;
      vec3 n=normalize(N);
      vec3 v=normalize(cameraPosition-P);
      vec3 r=reflect(-v,n);
      float f=pow(1.-max(0.,dot(n,v)),2.);
      float curve=dot(off,off);
      // A faint RGB fringe at the outer edges of the phosphor.
      vec2 tc=uv+off*(.0029*curve);
      vec2 bleed=vec2(.00062,0.)*(.3+curve);
      vec3 rgb=vec3(texture2D(art,tc+bleed).r,texture2D(art,tc).g,texture2D(art,tc-bleed).b);
      float density=1.-smoothstep(.0013,.0042,fwidth(tc.y));
      float lines=cos(tc.y*6.28318*292.);
      rgb*=1.-density*.070*(1.+lines);
      // The beam contracts into a bright horizontal line as the program changes.
      // Keep it on the GPU so scrubbing never uploads a canvas for each frame.
      float scan=abs(off.y)-(1.-signal);
      rgb*=1.-smoothstep(-.002,.002,scan);
      rgb+=vec3(.94,.97,.92)*smoothstep(0.,.05,signal)*
        (exp(-abs(scan)*320.)+.24*exp(-abs(scan)*66.));
      float edge=1.-.23*pow(abs(off.y),5.)-.21*pow(abs(off.x),5.)-.082*curve;
      float soft=exp(-2.3*length(off-vec2(-.36,.48)));
      vec3 dark=vec3(.051,.073,.069)+vec3(.056,.062,.061)*soft;
      vec3 color=(dark*(1.-live*.65)+rgb*(1.-signal*.54))*edge;
      // Long reflection of the studio softbox in the convex glass.
      float box=smoothstep(.035,.26,r.y-r.x*.14)*(1.-smoothstep(.41,.73,r.y));
      float band=1.-smoothstep(-.31,.74,r.x);
      float spec=box*band*(.17+.14*smoothstep(.18,.72,-r.x));
      float window=1.-smoothstep(.018,.083,abs(r.x+.78+r.y*.1));
      color+=vec3(.91,.93,.93)*(spec+.057*window+.37*f)*(1.-.76*live);
      color+=vec3(.032,.017,.012)*smoothstep(.6,1.,r.x);
      color+=.018*(hash(gl_FragCoord.xy)-.5);
      gl_FragColor=vec4(color,1.);
    }`,
  });
}
