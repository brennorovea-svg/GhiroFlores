"use client";import{a as W,b as G,c as k}from"./chunk-ZC4TZQCV.js";import"./chunk-GR4LGZKI.js";import"./chunk-FY3BCQWZ.js";import{y as b,z as D}from"./chunk-ZNVCLREM.js";import{a as B,b as A}from"./chunk-D7LJQ3RP.js";import{c as H}from"./chunk-OOJM4CTU.js";var r=H(B());var o=H(A()),_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,O=`
precision highp float;

uniform float uTime;
uniform vec2 uRes;
uniform float uSpeed;
uniform float uScale;
uniform int uOctaves;
uniform float uPersist;
uniform float uLacun;
uniform float uDrift;
uniform float uWarp;
uniform vec3 uCol1;
uniform vec3 uCol2;
uniform float uGain;
uniform float uSat;
uniform float uBright;
uniform float uAlpha;
uniform vec2 uPointer;
uniform float uCursorActive;
uniform float uCursorIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(41.713, 83.457))) * 35718.549);
}

float vnoise(vec2 p) {
  vec2 g = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);

  float tl = hash(g);
  float tr = hash(g + vec2(1.0, 0.0));
  float bl = hash(g + vec2(0.0, 1.0));
  float br = hash(g + vec2(1.0, 1.0));

  return mix(mix(tl, tr, w.x), mix(bl, br, w.x), w.y);
}

float layers(vec2 p) {
  float total = 0.0;
  float amp = 0.5;
  float angle = 0.47;
  float ca = cos(angle), sa = sin(angle);
  mat2 bend = mat2(ca, -sa, sa, ca);

  for (int k = 0; k < 8; k++) {
    if (k >= uOctaves) break;
    total += amp * vnoise(p);
    p = bend * p * uLacun + 193.7;
    amp *= uPersist;
  }

  return total;
}

void main() {
  vec2 coord = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  coord *= uScale;

  float t = uTime * uSpeed;

  vec2 pointerCoord = (uPointer * 2.0 - 1.0) * vec2(uRes.x / uRes.y, 1.0) * uScale;
  float cursorDist = length(coord - pointerCoord);
  float cursorInfluence = smoothstep(0.8, 0.0, cursorDist) * uCursorActive * uCursorIntensity;

  vec2 cursorDir = normalize(coord - pointerCoord + 0.001);
  vec2 warpedCoord = coord + cursorDir * cursorInfluence * 0.12;

  float q = layers(warpedCoord + t * uDrift);
  float r = layers(warpedCoord + q * (1.0 + cursorInfluence * 0.08) + t * uWarp);

  float blend = r * uGain;
  vec3 raw = mix(uCol1, uCol2, smoothstep(0.3, 0.7, blend));

  float luma = dot(raw, vec3(0.299, 0.587, 0.114));
  vec3 col = mix(vec3(luma), raw, uSat) + uBright;
  col = clamp(col, 0.0, 1.0);

  gl_FragColor = vec4(col, uAlpha);
}
`;function N(n){let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(n);return t?[parseInt(t[1],16)/255,parseInt(t[2],16)/255,parseInt(t[3],16)/255]:[0,0,0]}var z=({speed:n,scale:t,octaves:h,persistence:l,lacunarity:g,driftSpeed:R,warpSpeed:C,col1Rgb:y,col2Rgb:S,colorGain:w,saturation:E,brightness:c,opacity:m,pointer:f,cursorInteraction:x,cursorIntensity:P})=>{let i=(0,r.useRef)(null),{size:a,viewport:v}=W(),u=(0,r.useRef)(new b(.5,.5)),T=(0,r.useMemo)(()=>({uTime:{value:0},uRes:{value:new b(1,1)},uSpeed:{value:1},uScale:{value:1},uOctaves:{value:6},uPersist:{value:.6},uLacun:{value:2},uDrift:{value:.1},uWarp:{value:.3},uCol1:{value:new D(.1,.1,.1)},uCol2:{value:new D(.9,.9,.9)},uGain:{value:.95},uSat:{value:.7},uBright:{value:.1},uAlpha:{value:1},uPointer:{value:new b(.5,.5)},uCursorActive:{value:0},uCursorIntensity:{value:1}}),[]);return G((p,I)=>{if(!i.current)return;let e=i.current.material;e.uniforms.uTime.value=p.clock.elapsedTime,e.uniforms.uRes.value.set(a.width*v.dpr,a.height*v.dpr),e.uniforms.uSpeed.value=n,e.uniforms.uScale.value=t,e.uniforms.uOctaves.value=h,e.uniforms.uPersist.value=l,e.uniforms.uLacun.value=g,e.uniforms.uDrift.value=R,e.uniforms.uWarp.value=C,e.uniforms.uCol1.value.set(...y),e.uniforms.uCol2.value.set(...S),e.uniforms.uGain.value=w,e.uniforms.uSat.value=E,e.uniforms.uBright.value=c,e.uniforms.uAlpha.value=m,e.uniforms.uCursorActive.value=x?1:0,e.uniforms.uCursorIntensity.value=P;let d=1-Math.exp(-I/.15);u.current.x+=(f[0]-u.current.x)*d,u.current.y+=(f[1]-u.current.y)*d,e.uniforms.uPointer.value.set(u.current.x,u.current.y)}),(0,o.jsxs)("mesh",{ref:i,children:[(0,o.jsx)("planeGeometry",{args:[2,2]}),(0,o.jsx)("shaderMaterial",{vertexShader:_,fragmentShader:O,uniforms:T,transparent:!0})]})},V=({width:n="100%",height:t="100%",className:h="",children:l,speed:g=.6,scale:R=.6,octaves:C=6,persistence:y=.6,lacunarity:S=2.4,driftSpeed:w=.04,warpSpeed:E=.08,color1:c="#0a0a0a",color2:m="#e0e0e0",colorGain:f=1,saturation:x=0,brightness:P=.15,opacity:i=1,cursorInteraction:a=!1,cursorIntensity:v=1})=>{let u=(0,r.useMemo)(()=>N(c),[c]),T=(0,r.useMemo)(()=>N(m),[m]),p=(0,r.useRef)(null),[I,e]=(0,r.useState)([.5,.5]),d=(0,r.useCallback)(M=>{if(!a)return;let s=p.current?.getBoundingClientRect();if(!s)return;let F=(M.clientX-s.left)/s.width,L=1-(M.clientY-s.top)/s.height;e([F,L])},[a]);return(0,o.jsxs)("div",{ref:p,className:`watercolor-container ${h}`,style:{width:n,height:t},onPointerMove:d,children:[(0,o.jsx)(k,{className:"watercolor-canvas",orthographic:!0,camera:{position:[0,0,1],zoom:1,left:-1,right:1,top:1,bottom:-1},gl:{antialias:!0,alpha:!0},children:(0,o.jsx)(z,{speed:g,scale:R,octaves:C,persistence:y,lacunarity:S,driftSpeed:w,warpSpeed:E,col1Rgb:u,col2Rgb:T,colorGain:f,saturation:x,brightness:P,opacity:i,pointer:I,cursorInteraction:a,cursorIntensity:v})}),l&&(0,o.jsx)("div",{className:"watercolor-content",children:l})]})};V.displayName="Watercolor";var Y=V;export{Y as default};
