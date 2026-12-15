"use client";import{B as Oe,C as We,F as Ve,K as Ge,L as _e,N as je,O as Xe,P as Je,S as Ke,V as Qe,e as Se,k as we,n as Y,o as $e,r as Ie,s as Le,u as Re,x as Pe,y as Me,z as ke}from"./chunk-PFIKX2AE.js";import{a as mt,b as Ue}from"./chunk-D7LJQ3RP.js";import{c as Te}from"./chunk-OOJM4CTU.js";var v=Te(mt());var fe=Te(Ue()),re=6,Z=5,dt=c=>{let m=window.matchMedia("(prefers-reduced-motion: reduce)");return m.addEventListener("change",c),()=>m.removeEventListener("change",c)},ft=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,M=(c,m,i)=>Math.min(i,Math.max(m,c)),pt=c=>typeof Intl>"u"||typeof Intl.Segmenter>"u"?Array.from(c):Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(c),m=>m.segment),q=null,Ye=(c,m)=>{let i=c.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);if(i)return[Number(i[1])/255,Number(i[2])/255,Number(i[3])/255];if(q||(q=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!q||(q.fillStyle="#010203",q.fillStyle=c,String(q.fillStyle)==="#010203"&&c.trim().toLowerCase()!=="#010203"))return m;q.clearRect(0,0,1,1),q.fillRect(0,0,1,1);let r=q.getImageData(0,0,1,1).data;return[r[0]/255,r[1]/255,r[2]/255]},vt=`
out vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,gt=`
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 a = texture(uSource, vUv + uTexel * vec2(-1.0, -1.0));
  vec4 b = texture(uSource, vUv + uTexel * vec2(1.0, -1.0));
  vec4 c = texture(uSource, vUv + uTexel * vec2(-1.0, 1.0));
  vec4 d = texture(uSource, vUv + uTexel * vec2(1.0, 1.0));
  vec4 e = texture(uSource, vUv + uTexel * vec2(-2.0, 0.0));
  vec4 f = texture(uSource, vUv + uTexel * vec2(2.0, 0.0));
  vec4 g = texture(uSource, vUv + uTexel * vec2(0.0, -2.0));
  vec4 h = texture(uSource, vUv + uTexel * vec2(0.0, 2.0));
  fragColor = (a + b + c + d) * 0.15 + (e + f + g + h) * 0.05 + texture(uSource, vUv) * 0.2;
}
`,bt=`
precision highp float;
uniform sampler2D uL0;
uniform sampler2D uL1;
uniform sampler2D uL2;
uniform sampler2D uL3;
uniform sampler2D uL4;
uniform sampler2D uL5;
uniform sampler2D uNoise;
uniform vec2 uResolution;
uniform float uEm;
uniform float uTime;
uniform float uClock;
uniform float uDuration;
uniform float uSpan;
uniform float uMode;
uniform float uExit;
uniform vec4 uLines[${re}];
uniform float uLineCount;
uniform float uRise;
uniform float uTurbulence;
uniform float uSoftness;
uniform float uDensity;
uniform float uLetterLayer;
uniform vec3 uText;
uniform vec3 uSmoke;
out vec4 fragColor;

float hash1(float n) {
  return fract(sin(n * 127.1) * 43758.5453);
}

vec2 flow(vec2 q, float t) {
  vec4 a = texture(uNoise, q * 0.045 + vec2(t * 0.011, -t * 0.019));
  vec4 b = texture(uNoise, q * 0.11 + vec2(-t * 0.017, -t * 0.031) + a.ba * 0.5);
  return (a.rg - 0.5) * 1.6 + (b.rg - 0.5) * 0.8;
}

float strands(vec2 q, float t, float seed) {
  vec2 w = q * vec2(0.085, 0.034) + vec2(seed, -t * 0.05) + flow(q * 0.8 + seed * 9.0, t) * 0.05;
  float n = texture(uNoise, w).b * 0.62 + texture(uNoise, w * 2.3 + vec2(0.37, 0.11)).a * 0.38;
  float ridge = 1.0 - abs(n * 2.0 - 1.0);
  return ridge * ridge * ridge;
}

vec2 level(vec2 uv, int i) {
  if (i <= 0) return texture(uL0, uv).rg;
  if (i == 1) return texture(uL1, uv).rg;
  if (i == 2) return texture(uL2, uv).rg;
  if (i == 3) return texture(uL3, uv).rg;
  if (i == 4) return texture(uL4, uv).rg;
  return texture(uL5, uv).rg;
}

float blurred(vec2 p, float amount, float parity) {
  vec2 uv = p / uResolution;
  if (uv.x < -0.02 || uv.y < -0.02 || uv.x > 1.02 || uv.y > 1.02) return 0.0;
  float l = clamp(amount, 0.0, ${Z}.0);
  int i = int(floor(l));
  vec2 a = level(uv, i);
  vec2 b = level(uv, min(i + 1, ${Z}));
  vec2 m = mix(a, b, fract(l));
  float boost = 1.0 + l * 0.55;
  return min((parity < 0.5 ? m.x : m.y) * boost, 1.0);
}

float orderFor(int line, vec2 p) {
  vec4 band = uLines[line];
  float u = clamp((p.x - band.x) / max(band.y - band.x, 1.0), 0.0, 1.0);
  float o = u;
  if (uMode > 0.5 && uMode < 1.5) o = 1.0 - u;
  else if (uMode > 1.5 && uMode < 2.5) o = abs(u - 0.5) * 2.0;
  else if (uMode > 2.5 && uMode < 3.5) o = 1.0 - abs(u - 0.5) * 2.0;
  else if (uMode > 3.5) o = hash1(floor((p.x - band.x) / (uEm * 0.55)) + float(line) * 17.0);
  return (float(line) + o) / max(uLineCount, 1.0);
}

float progressFor(int line, vec2 p) {
  float local = clamp((uClock - orderFor(line, p) * uSpan) / max(uDuration, 0.05), 0.0, 1.0);
  return uExit > 0.5 ? 1.0 - local : local;
}

vec2 cloudFor(int line, vec2 p, vec2 q, vec2 stream, float body, out float prog) {
  prog = progressFor(line, p);
  float k = 1.0 - prog;
  float lift = uExit > 0.5 ? -1.0 : 1.0;
  vec2 source = p + vec2(0.0, lift * uRise * uEm * k * k * 1.2) + stream * uTurbulence * uEm * 0.45 * k;
  float shape = blurred(source, k * uSoftness * ${Z}.0, mod(float(line), 2.0));
  float texture_ = mix(1.0, body, smoothstep(0.05, 0.5, k));
  float appear = smoothstep(0.0, 0.45, prog);
  float alpha = clamp(shape * texture_ * appear * mix(1.0, 0.5 * uDensity, smoothstep(0.0, 0.7, k)), 0.0, 1.0);
  alpha *= mix(1.0, uLetterLayer, step(0.999, prog));
  return vec2(alpha, smoothstep(0.62, 0.98, prog));
}

void main() {
  vec2 p = gl_FragCoord.xy;
  float t = uTime;
  vec2 q = p / uEm;
  vec2 stream = flow(q, t);
  float billow = texture(uNoise, q * 0.07 + stream * 0.035 - vec2(0.0, t * 0.035)).g;
  vec2 fibre = q * vec2(0.62, 0.16) + stream * 0.05 - vec2(0.0, t * 0.09);
  float fine = texture(uNoise, fibre).b * 0.6 + texture(uNoise, fibre * 2.2 + vec2(0.31, 0.17)).a * 0.4;
  float streak = pow(1.0 - abs(fine * 2.0 - 1.0), 2.0);
  float body = (0.45 + 0.9 * billow) * (0.25 + 1.3 * streak);

  int first = 0;
  int second = -1;
  float best = 1e9;
  float next = 1e9;
  for (int i = 0; i < ${re}; i++) {
    if (float(i) >= uLineCount) break;
    vec4 band = uLines[i];
    float d = abs(p.y - (band.z + band.w) * 0.5);
    if (d < best) {
      next = best;
      second = first;
      best = d;
      first = i;
    } else if (d < next) {
      next = d;
      second = i;
    }
  }
  if (uLineCount < 1.5) second = -1;
  float prog;
  vec2 a = cloudFor(first, p, q, stream, body, prog);
  float progB = 0.0;
  vec2 b = vec2(0.0);
  if (second >= 0) b = cloudFor(second, p, q, stream, body, progB);
  float letter = 1.0 - (1.0 - a.x) * (1.0 - b.x);
  float weight = a.x + b.x;
  float settle = weight > 1e-4 ? (a.y * a.x + b.y * b.x) / weight : a.y;

  vec3 tone = mix(uSmoke, uText, settle);
  fragColor = vec4(tone * letter, letter);
}
`,xt=()=>{let m=new Uint8Array(262144),i=(s,x)=>{let w=new Float32Array(s*s),f=x*2654435761;for(let p=0;p<w.length;p++)f=(f^f<<13)>>>0,f=(f^f>>>17)>>>0,f=(f^f<<5)>>>0,w[p]=f%1e5/1e5;return(p,h)=>{let k=p*s,y=h*s,g=Math.floor(k),u=Math.floor(y),E=k-g,a=y-u,b=E*E*E*(E*(E*6-15)+10),H=a*a*a*(a*(a*6-15)+10),d=(F,n)=>w[(n%s+s)%s*s+(F%s+s)%s],A=d(g,u)+(d(g+1,u)-d(g,u))*b,W=d(g,u+1)+(d(g+1,u+1)-d(g,u+1))*b;return A+(W-A)*H}},r=[0,1,2,3].map(s=>[4,8,16,32].map((x,w)=>i(x,s*13+w*7+3)));for(let s=0;s<256;s++)for(let x=0;x<256;x++){let w=x/256,f=s/256;for(let p=0;p<4;p++){let h=0,k=.5,y=0;for(let g of r[p])h+=g(w,f)*k,y+=k,k*=.5;m[(s*256+x)*4+p]=Math.round(h/y*255)}}let o=new _e(m,256,256,Le);return o.wrapS=we,o.wrapT=we,o.minFilter=$e,o.magFilter=Y,o.generateMipmaps=!0,o.colorSpace=Re,o.needsUpdate=!0,o},ht=(c,m,i)=>{let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),r.style.position="absolute",r.style.pointerEvents="none",r.style.display="block",r.style.zIndex="0",c.prepend(r);let o;try{o=new Qe({canvas:r,alpha:!0,premultipliedAlpha:!0,antialias:!1})}catch{return r.remove(),null}if(!o.capabilities.isWebGL2)return o.dispose(),r.remove(),null;o.setClearColor(0,0),o.autoClear=!1;let s=new Ke(-1,1,1,-1,0,1),x=new Xe(2,2),w=Array.from({length:re},()=>new Oe),f=(e,t,l)=>new Je({glslVersion:Pe,uniforms:t,vertexShader:vt,fragmentShader:e,depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,blending:l}),p=f(gt,{uSource:{value:null},uTexel:{value:new Me}},Se),h=f(bt,{uL0:{value:null},uL1:{value:null},uL2:{value:null},uL3:{value:null},uL4:{value:null},uL5:{value:null},uNoise:{value:null},uResolution:{value:new Me(1,1)},uEm:{value:40},uTime:{value:0},uClock:{value:0},uDuration:{value:1},uSpan:{value:1},uMode:{value:0},uExit:{value:0},uLines:{value:w},uLineCount:{value:1},uRise:{value:1},uTurbulence:{value:1},uSoftness:{value:1},uDensity:{value:1},uLetterLayer:{value:1},uText:{value:new ke(1,1,1)},uSmoke:{value:new ke(1,1,1)}},Se),k=xt();h.uniforms.uNoise.value=k;let y=new Ge(x,h);y.frustumCulled=!1;let g=new Ve;g.add(y);let u=null,E=[],a=1,b=40,H=1,d=1,A=1,W=1,F=[1,1,1],n="hidden",B=0,ie=Math.random()*40,L=1,ee=1,D=0,z=0,C=0,U=!0,V=!1,G=!1,$=!1,I=i.current.visible,te=["left","right","center","edges","random"],He=()=>{E.forEach(e=>e.dispose()),E=[],u?.dispose(),u=null},pe=()=>{let e=i.current,t=Array.from(m.querySelectorAll("[data-smoke-index]")),l=c.getBoundingClientRect(),T=getComputedStyle(m);b=parseFloat(T.fontSize)||16,A=Math.max(1,t.length);let P=b*(.9+M(e.turbulence,0,3)*.3),be=b*(.6+.4*M(e.rise,0,4)),rt=b*(.5+.9*M(e.rise,0,4)),xe=l.width+P*2,he=l.height+be+rt;r.style.left=`${-P}px`,r.style.top=`${-be}px`,r.style.width=`${xe}px`,r.style.height=`${he}px`,a=Math.min(window.devicePixelRatio||1,2)*M(e.quality,.25,1),o.setPixelRatio(a),o.setSize(xe,he,!1),H=Math.max(1,Math.round(xe*a)),d=Math.max(1,Math.round(he*a));let ue=document.createElement("canvas");ue.width=H,ue.height=d;let O=ue.getContext("2d"),_=[],it=(R,S)=>_.findIndex(j=>Math.abs((j.top+j.bottom)/2-R)<S*.5);if(O){O.clearRect(0,0,H,d),O.fillStyle="#ffffff",O.textBaseline="alphabetic",O.font=`${T.fontStyle} ${T.fontWeight} ${b*a}px ${T.fontFamily}`;let R=O.measureText("Hg"),S=R.fontBoundingBoxAscent||b*a*.8,j=R.fontBoundingBoxDescent||b*a*.2;for(let ne of t){let Q=ne.textContent??"";if(!Q.trim())continue;let ae=ne.getBoundingClientRect(),le=(ae.left-l.left+P)*a,ce=(ae.top-l.top+be)*a,me=ae.height*a,ut=ce+me*S/(S+j),de=it(d-ce-me/2,me),at=de>=0?de:_.length;O.fillStyle=at%2===0?"#ff0000":"#00ff00",O.fillText(Q,le,ut);let lt=d-ce,ct=d-(ce+me),oe=de>=0?_[de]:void 0,ze=le+ae.width*a;oe?(oe.x0=Math.min(oe.x0,le),oe.x1=Math.max(oe.x1,ze)):_.push({x0:le,x1:ze,top:lt,bottom:ct})}}W=Math.max(1,Math.min(re,_.length));for(let R=0;R<re;R++){let S=_[Math.min(R,_.length-1)]??{x0:0,x1:H,top:d,bottom:0};w[R].set(S.x0,S.x1,S.top,S.bottom)}He(),u=new je(ue),u.minFilter=Y,u.magFilter=Y,u.generateMipmaps=!1,u.colorSpace=Re,u.premultiplyAlpha=!0,u.needsUpdate=!0;let st=Math.max(1,b*a/60),Ae=u,ye=H,Ee=d;for(let R=1;R<=Z;R++){let S=R===1?Math.max(1,Math.round(st)):2,j=Math.max(2,Math.round(ye/S)),ne=Math.max(2,Math.round(Ee/S)),Q=new We(j,ne,{type:Ie,format:Le,minFilter:Y,magFilter:Y,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});p.uniforms.uSource.value=Ae,p.uniforms.uTexel.value.set(1/ye*Math.max(1,S*.75),1/Ee*Math.max(1,S*.75)),y.material=p,o.setRenderTarget(Q),o.render(g,s),E.push(Q),Ae=Q.texture,ye=j,Ee=ne}o.setRenderTarget(null),y.material=h,F=Ye(getComputedStyle(m).color,[1,1,1])},ve=()=>{let e=i.current,t=M(e.duration,.1,10);return ee=M(e.stagger,0,2)*Math.max(0,A-1),{duration:t,total:ee+t}},N=e=>{m.style.opacity=String(e)},et=()=>{let e=i.current,t=h.uniforms,l=Ye(e.smokeColor,F),{duration:T}=ve();t.uL0.value=u;for(let P=1;P<=Z;P++)t[`uL${P}`].value=E[P-1]?.texture??null;t.uResolution.value.set(H,d),t.uEm.value=b*a,t.uTime.value=ie,t.uClock.value=n==="hidden"?-1e4:n==="shown"?1e4:B,t.uDuration.value=T,t.uSpan.value=ee,t.uMode.value=D,t.uExit.value=n==="dissolving"?1:0,t.uLineCount.value=W,t.uRise.value=M(e.rise,0,4),t.uTurbulence.value=M(e.turbulence,0,3),t.uSoftness.value=M(e.softness,.1,1.5),t.uDensity.value=M(e.density,0,3),t.uLetterLayer.value=L,t.uText.value.set(F[0],F[1],F[2]),t.uSmoke.value.set(l[0],l[1],l[2])},X=()=>{!u||E.length<Z||(et(),y.material=h,o.setRenderTarget(null),o.clear(),n!=="hidden"&&o.render(g,s))},tt=()=>{n="shown",N(1),$||($=!0,i.current.onComplete?.())},nt=e=>{let t=i.current,l=M(t.speed,.05,4);if(ie+=e*l,n==="condensing"){B+=e*l;let{total:T}=ve();B>=T&&(tt(),L=1)}else if(n==="dissolving"){B+=e*l;let{total:T}=ve();B>=T&&(n="hidden")}n==="shown"&&L>0&&(L=Math.max(0,L-e/.35))},ot=()=>i.current.reduced?!1:n==="condensing"||n==="dissolving"?!0:n==="shown"?L>0:!1,Ce=e=>{if(z=0,V)return;let t=Math.min(.05,Math.max(0,(e-C)/1e3));C=e,nt(t),X(),U&&!document.hidden&&ot()&&(z=requestAnimationFrame(Ce))};function J(){V||z||!U||(C=performance.now(),z=requestAnimationFrame(Ce))}let K=e=>{let t=i.current;if(G=!0,$=!1,D=te.indexOf(e??t.direction),D<0&&(D=0),t.reduced){n="shown",L=0,N(1),X();return}n="condensing",B=-M(t.delay,0,10),L=1,N(0),J()},Fe=()=>{let e=i.current;if(G=!0,e.reduced){n="hidden",N(0),X();return}D=te.indexOf(e.direction),D<0&&(D=0),n="dissolving",B=0,L=1,N(0),J()},ge=()=>{pe(),X(),J()},De=e=>{let t=i.current;if(!t.replayOnHover||t.reduced||e.pointerType==="touch"||n==="condensing"||n==="dissolving")return;let l=c.getBoundingClientRect(),T=e.clientX<l.left+l.width/2?"left":"right";K(T)};c.addEventListener("pointerenter",De);let Be=new ResizeObserver(()=>ge());Be.observe(c);let Ne=new IntersectionObserver(e=>{let t=e[0];U=e.some(T=>T.isIntersecting);let l=i.current;!G&&l.trigger==="view"&&l.visible&&t&&t.intersectionRatio>=.35&&K(),U&&J()},{threshold:[0,.35,1],rootMargin:"120px 0px"});Ne.observe(c);let qe=()=>{document.hidden||J()};document.addEventListener("visibilitychange",qe),document.fonts?.ready&&document.fonts.ready.then(()=>!V&&ge()).catch(()=>{}),pe();let se=i.current;return se.visible?se.reduced||se.trigger==="manual"?(n="shown",L=0,G=!0,N(1)):se.trigger==="mount"?K():N(0):N(0),X(),{measure:ge,sync:()=>{let e=i.current;if(e.visible!==I){I=e.visible;let l=n==="shown"||n==="condensing";e.visible&&!l?K():!e.visible&&l&&Fe()}e.reduced&&n!=="hidden"&&(n="shown",L=0,N(1));let t=Math.min(window.devicePixelRatio||1,2)*M(e.quality,.25,1);Math.abs(t-a)>.001&&pe(),X(),J()},destroy:()=>{V=!0,cancelAnimationFrame(z),c.removeEventListener("pointerenter",De),document.removeEventListener("visibilitychange",qe),Be.disconnect(),Ne.disconnect(),He(),x.dispose(),p.dispose(),h.dispose(),k.dispose(),o.dispose(),o.forceContextLoss(),r.remove(),m.style.opacity=""},replay:e=>K(e),condense:()=>K(),dissolve:Fe}},Ze=(0,v.forwardRef)(function({text:m="Out of thin air",as:i="span",fontSize:r="clamp(2.75rem, 8vw, 6.5rem)",fontWeight:o=600,letterSpacing:s="-0.035em",lineHeight:x=1.1,align:w="center",color:f,smokeColor:p="#B19EEF",trigger:h="view",visible:k=!0,direction:y="left",delay:g=.15,duration:u=.9,stagger:E=.11,rise:a=1,turbulence:b=1,softness:H=1,density:d=1,speed:A=1,replayOnHover:W=!1,quality:F=1,onComplete:n,className:B,style:ie},L){let ee=i,D=(0,v.useRef)(null),z=(0,v.useRef)(null),C=(0,v.useRef)(null),U=(0,v.useSyncExternalStore)(dt,ft,()=>!1),V=(0,v.useMemo)(()=>pt(m),[m]),G=(0,v.useRef)({smokeColor:p,trigger:h,visible:k,direction:y,delay:g,duration:u,stagger:E,rise:a,turbulence:b,softness:H,density:d,speed:A,replayOnHover:W,quality:F,reduced:U,onComplete:n});return(0,v.useEffect)(()=>{G.current={smokeColor:p,trigger:h,visible:k,direction:y,delay:g,duration:u,stagger:E,rise:a,turbulence:b,softness:H,density:d,speed:A,replayOnHover:W,quality:F,reduced:U,onComplete:n},C.current?.sync()}),(0,v.useEffect)(()=>{let $=D.current,I=z.current;if(!$||!I)return;let te=ht($,I,G);return C.current=te,()=>{te?.destroy(),C.current=null}},[]),(0,v.useEffect)(()=>{C.current?.measure()},[V,r,o,s,x,w,f]),(0,v.useImperativeHandle)(L,()=>({replay:()=>C.current?.replay(),condense:()=>C.current?.condense(),dissolve:()=>C.current?.dissolve()}),[]),(0,fe.jsx)(ee,{ref:D,className:["smoke-type",B].filter(Boolean).join(" "),style:{fontSize:typeof r=="number"?`${r}px`:r,fontWeight:o,letterSpacing:s,lineHeight:x,textAlign:w,color:f,...ie},children:(0,fe.jsx)("span",{ref:z,style:{position:"relative",zIndex:1,opacity:U?1:0,whiteSpace:"pre-wrap"},children:V.map(($,I)=>(0,fe.jsx)("span",{"data-smoke-index":I,children:$},I))})})});Ze.displayName="SmokeType";var wt=Ze;export{Ze as SmokeType,wt as default};
