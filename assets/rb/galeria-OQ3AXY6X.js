import{a as j,b as ee,c as te}from"./chunk-ZC4TZQCV.js";import"./chunk-FY3BCQWZ.js";import{M as Z,l as B,n as D,v as Q,y as G}from"./chunk-ZNVCLREM.js";import{a as J,b as U}from"./chunk-D7LJQ3RP.js";import{c as _}from"./chunk-OOJM4CTU.js";var M=_(J());var t=_(J());var p=_(U()),se=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ie=`
precision highp float;

varying vec2 vUv;

uniform sampler2D uMap;
uniform vec2 uPlanePx;
uniform vec2 uTexPx;
uniform float uShift;
uniform float uIntensity;
uniform float uMaxShift;
uniform float uRadiusPx;
uniform float uHasTexture;

vec2 coverFit(vec2 uv, vec2 planeSize, vec2 texSize) {
  float planeAspect = planeSize.x / max(planeSize.y, 1.0);
  float texAspect = texSize.x / max(texSize.y, 1.0);
  vec2 ratio = vec2(
    min(planeAspect / max(texAspect, 0.0001), 1.0),
    min((1.0 / planeAspect) / max(1.0 / texAspect, 0.0001), 1.0)
  );
  return uv * ratio + (1.0 - ratio) * 0.5;
}

float roundedBoxAlpha(vec2 uv, vec2 sizePx, float radiusPx) {
  vec2 p = (uv - 0.5) * sizePx;
  vec2 half_ = sizePx * 0.5 - vec2(radiusPx);
  vec2 d = abs(p) - half_;
  float outside = length(max(d, 0.0));
  float inside = min(max(d.x, d.y), 0.0);
  float dist = outside + inside - radiusPx;
  return clamp(0.5 - dist, 0.0, 1.0);
}

void main() {
  vec2 uv = coverFit(vUv, uPlanePx, uTexPx);

  float zoom = 1.0 / (1.0 + 2.0 * uMaxShift);
  uv = (uv - 0.5) * zoom + 0.5;
  uv.x += uShift * uIntensity * zoom;

  vec4 tex;
  if (uHasTexture > 0.5) {
    tex = texture2D(uMap, uv);
  } else {
    tex = vec4(mix(vec3(0.07), vec3(0.12), vUv.y), 1.0);
  }

  float mask = uRadiusPx > 0.5 ? roundedBoxAlpha(vUv, uPlanePx, uRadiusPx) : 1.0;
  gl_FragColor = vec4(tex.rgb, tex.a * mask);
}
`;function N(a,i,d){return Math.max(i,Math.min(d,a))}function le(){return{uMap:{value:null},uPlanePx:{value:new G(1,1)},uTexPx:{value:new G(1,1)},uShift:{value:0},uIntensity:{value:.4},uMaxShift:{value:.2},uRadiusPx:{value:0},uHasTexture:{value:0}}}var ue=({src:a,index:i,imageWidth:d,imageHeight:r,gap:T,parallaxIntensity:C,uvScale:h,borderRadius:R,loop:x,totalCount:m,scrollRef:L})=>{let f=(0,t.useRef)(null),o=(0,t.useRef)(null),{size:W}=j(),[O]=t.default.useState(le),A=(0,t.useRef)({parallaxIntensity:C,uvScale:h,borderRadius:R,imageWidth:d,imageHeight:r,gap:T,loop:x});return(0,t.useEffect)(()=>{A.current={parallaxIntensity:C,uvScale:h,borderRadius:R,imageWidth:d,imageHeight:r,gap:T,loop:x}},[C,h,R,d,r,T,x]),(0,t.useEffect)(()=>{if(!a)return;let g=!1,S=new Z;return S.setCrossOrigin("anonymous"),S.load(a,n=>{if(g){n.dispose();return}n.colorSpace=Q,n.minFilter=D,n.magFilter=D,n.wrapS=B,n.wrapT=B,o.current=n},void 0,()=>{g||(o.current=null)}),()=>{g=!0,o.current&&(o.current.dispose(),o.current=null)}},[a]),ee(()=>{let g=f.current;if(!g)return;let n=g.material.uniforms,u=A.current,y=L.current;if(!y)return;let I=u.imageWidth+u.gap,w=i*I-y.current;if(u.loop&&m>0){let c=m*I,F=c*.5;w=((w+F)%c+c)%c-F}g.position.x=w,g.position.y=0,g.scale.set(u.imageWidth,u.imageHeight,1);let z=Math.max(W.width,1),b=N(w/z,-u.uvScale,u.uvScale);if(n.uShift.value=-b,n.uIntensity.value=u.parallaxIntensity,n.uMaxShift.value=u.uvScale*u.parallaxIntensity,n.uRadiusPx.value=u.borderRadius,n.uPlanePx.value.set(u.imageWidth,u.imageHeight),o.current?.image){n.uMap.value=o.current;let c=o.current.image;n.uTexPx.value.set(c.naturalWidth||c.width||1,c.naturalHeight||c.height||1),n.uHasTexture.value=1}else n.uHasTexture.value=0}),(0,p.jsxs)("mesh",{ref:f,children:[(0,p.jsx)("planeGeometry",{args:[1,1,1,1]}),(0,p.jsx)("shaderMaterial",{vertexShader:se,fragmentShader:ie,uniforms:O,transparent:!0})]})},ce=()=>{let a=(0,t.useRef)(null),{size:i,set:d}=j();return(0,t.useEffect)(()=>{let r=a.current;r&&(r.left=-i.width/2,r.right=i.width/2,r.top=i.height/2,r.bottom=-i.height/2,r.near=.1,r.far=1e3,r.position.set(0,0,10),r.updateProjectionMatrix(),d({camera:r}))},[i.width,i.height,d]),(0,p.jsx)("orthographicCamera",{ref:a})},re=t.default.forwardRef(({images:a,imageWidth:i=420,imageHeight:d=560,gap:r=32,parallaxIntensity:T=.4,uvScale:C=.85,lerp:h=.08,wheelSensitivity:R=1,dragSensitivity:x=1.4,loop:m=!1,borderRadius:L=16,autoplaySpeed:f=0,pauseOnHover:o=!0,showProgress:W=!0,className:O,style:A},g)=>{let S=(0,t.useRef)(null),n=(0,t.useRef)(null),u=(0,t.useRef)(!1),y=(0,t.useRef)(!1),I=(0,t.useRef)(0),w=(0,t.useRef)(null),z=(0,t.useRef)(null),b=(0,t.useRef)({current:0,target:0,limit:0}),c=(0,t.useRef)({lerp:h,wheelSensitivity:R,dragSensitivity:x,autoplaySpeed:f,loop:m,pauseOnHover:o,imageWidth:i,gap:r,count:a.length});(0,t.useEffect)(()=>{c.current={lerp:h,wheelSensitivity:R,dragSensitivity:x,autoplaySpeed:f,loop:m,pauseOnHover:o,imageWidth:i,gap:r,count:a.length}},[h,R,x,f,m,o,i,r,a.length]);let F=(0,t.useCallback)(()=>{let e=S.current;if(!e)return;let s=a.length*(i+r)-r,l=e.clientWidth;b.current.limit=m?Number.POSITIVE_INFINITY:Math.max(0,s-l)},[a.length,i,r,m]);(0,t.useEffect)(()=>{F();let e=S.current;if(!e||typeof ResizeObserver>"u")return;let s=new ResizeObserver(F);return s.observe(e),()=>s.disconnect()},[F]);let Y=(0,t.useRef)(null);(0,t.useEffect)(()=>{let e=s=>{let l=b.current,P=c.current,H=w.current??s,k=Math.max(0,(s-H)/1e3);w.current=s,P.autoplaySpeed!==0&&!y.current&&!(P.pauseOnHover&&u.current)&&(l.target+=P.autoplaySpeed*k),P.loop||(l.target=N(l.target,0,l.limit));let X=N(P.lerp,.001,1);if(l.current+=(l.target-l.current)*X,z.current&&!P.loop&&l.limit>0){let v=N(l.current/l.limit,0,1);z.current.style.transform=`scaleX(${v})`}n.current=requestAnimationFrame(e)};return Y.current=e,n.current=requestAnimationFrame(e),()=>{n.current!==null&&cancelAnimationFrame(n.current),n.current=null,Y.current=null,w.current=null}},[]),(0,t.useEffect)(()=>{let e=S.current;if(!e)return;let s=v=>{let V=c.current,$=Math.abs(v.deltaX)>Math.abs(v.deltaY)?v.deltaX:v.deltaY;b.current.target+=$*V.wheelSensitivity},l=v=>{y.current=!0,I.current=v.clientX,e.setPointerCapture(v.pointerId),e.style.cursor="grabbing"},P=v=>{if(!y.current)return;let V=c.current,$=v.clientX-I.current;I.current=v.clientX,b.current.target-=$*V.dragSensitivity},H=v=>{if(y.current){y.current=!1;try{e.releasePointerCapture(v.pointerId)}catch{}e.style.cursor="grab"}},k=()=>{u.current=!0},X=()=>{u.current=!1};return e.addEventListener("wheel",s,{passive:!0}),e.addEventListener("pointerdown",l),e.addEventListener("pointermove",P),e.addEventListener("pointerup",H),e.addEventListener("pointercancel",H),e.addEventListener("pointerleave",H),e.addEventListener("mouseenter",k),e.addEventListener("mouseleave",X),()=>{e.removeEventListener("wheel",s),e.removeEventListener("pointerdown",l),e.removeEventListener("pointermove",P),e.removeEventListener("pointerup",H),e.removeEventListener("pointercancel",H),e.removeEventListener("pointerleave",H),e.removeEventListener("mouseenter",k),e.removeEventListener("mouseleave",X)}},[]);let q=(0,t.useCallback)(e=>{let s=c.current,l=e*(s.imageWidth+s.gap);b.current.target=s.loop?l:N(l,0,b.current.limit)},[]),K=(0,t.useCallback)(()=>{b.current.target=0,b.current.current=0},[]);(0,t.useImperativeHandle)(g,()=>({scrollToIndex:q,reset:K}),[q,K]);let ae=(0,t.useMemo)(()=>a.map((e,s)=>`${s}-${e}`),[a]),oe=["parallax-carousel",O].filter(Boolean).join(" ");return(0,p.jsxs)("div",{ref:S,className:oe,style:A,children:[(0,p.jsxs)(te,{gl:{antialias:!0,alpha:!0},dpr:[1,2],className:"parallax-carousel__canvas",children:[(0,p.jsx)(ce,{}),a.map((e,s)=>(0,p.jsx)(ue,{src:e,index:s,imageWidth:i,imageHeight:d,gap:r,parallaxIntensity:T,uvScale:C,borderRadius:L,loop:m,totalCount:a.length,scrollRef:b},ae[s]))]}),W&&!m&&(0,p.jsx)("div",{className:"parallax-carousel__progress","aria-hidden":!0,children:(0,p.jsx)("div",{ref:z,className:"parallax-carousel__progress-bar",style:{transform:"scaleX(0)"}})})]})});re.displayName="ParallaxCarousel";var ne=re;var E=_(U());function me({images:a,name:i}){let d=(0,M.useRef)(null),r=(0,M.useRef)(null),[T,C]=(0,M.useState)(0),[h,R]=(0,M.useState)(0);(0,M.useEffect)(()=>{let f=new ResizeObserver(([o])=>C(Math.round(o.contentRect.width)));return f.observe(d.current),()=>f.disconnect()},[]);let x=Math.round(Math.min(T*.84,460)),m=a.length,L=f=>{let o=(f+m)%m;r.current?.scrollToIndex(o),R(o)};return(0,E.jsxs)("div",{className:"gal-c",ref:d,"aria-roledescription":"carrossel","aria-label":`Fotos de ${i}`,children:[T>0&&(0,E.jsx)("div",{style:{height:x},children:(0,E.jsx)(ne,{ref:r,images:a,imageWidth:x,imageHeight:x,gap:16,borderRadius:24,parallaxIntensity:.35,wheelSensitivity:0,dragSensitivity:1.3,showProgress:!1,loop:!1})}),(0,E.jsxs)("div",{className:"gal-nav",children:[a.map((f,o)=>(0,E.jsx)("button",{type:"button",className:"th","aria-label":`Foto ${o+1} de ${m}`,"aria-current":h===o,onClick:()=>L(o),children:(0,E.jsx)("img",{src:f,alt:"",loading:"lazy"})},o)),(0,E.jsxs)("span",{className:"ar",children:[(0,E.jsx)("button",{type:"button","aria-label":"Foto anterior",onClick:()=>L(h-1),children:"\u2039"}),(0,E.jsx)("button",{type:"button","aria-label":"Pr\xF3xima foto",onClick:()=>L(h+1),children:"\u203A"})]})]})]})}export{me as default};
