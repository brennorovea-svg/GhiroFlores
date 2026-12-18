/* Ghiro Flores · comportamento e motion. Todo o texto já vem no HTML; este arquivo só melhora a experiência. */
{
const d=document,EZ="cubic-bezier(.22,1,.36,1)",RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
const up=(el,delay,dur)=>el&&el.animate([{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:dur||700,delay:delay||0,easing:EZ,fill:"backwards"});

/* menu sanduíche: etiquetas penduradas (M4, escolha do Brenno 15/12) */
const bur=$(".burger"),menu=$("#menu");
let scrim=null;
function setMenu(open){
 if(!menu||open===menu.classList.contains("open"))return;
 bur.setAttribute("aria-expanded",open);menu.classList.toggle("open",open);
 if(open){scrim=d.createElement("div");scrim.className="scrim";scrim.addEventListener("click",()=>setMenu(false));d.body.appendChild(scrim);
  menu.querySelector("a").focus();}
 else if(scrim){scrim.remove();scrim=null;}
}
if(bur)bur.addEventListener("click",()=>setMenu(!menu.classList.contains("open")));
d.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu&&menu.classList.contains("open")){setMenu(false);bur.focus();}});

/* hero Rosê: tipografia cinética (01) + marca-texto (15) + marca girando */
function split(h){const out=[];const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(d.createTextNode(" "));return;}const o=d.createElement("span");o.className="mw";const i=d.createElement("span");i.textContent=w;o.appendChild(i);f.appendChild(o);out.push(i);});n.replaceChild(f,c);}else walk(c);});};walk(h);return out;}
const hero=$(".hero");
if(hero){
 const h1=hero.querySelector("h1"),ems=[...hero.querySelectorAll("h1 em, h1 .tag")];
 if(RM){ems.forEach(e=>e.classList.add("on"));}
 else{
  const ws=split(h1);ws.forEach((s,i)=>s.animate([{opacity:0,transform:"scale(.55) translateY(14px)"},{opacity:1,transform:"none"}],{duration:480,delay:i*80,easing:EZ,fill:"backwards"}));
  const t=ws.length*80+300;
  [hero.querySelector(".cta")].forEach((e,i)=>up(e,t+i*70));
  ems.forEach((e,i)=>setTimeout(()=>e.classList.add("on"),t+i*260));
  const mk=hero.querySelector(".mk");if(mk)mk.animate([{opacity:0,transform:"rotate(-10deg) scale(.8)"},{opacity:1,transform:getComputedStyle(mk).transform}],{duration:900,delay:200,easing:EZ,fill:"backwards"});
 }
}

/* ramos que crescem */
if(!RM)$$(".deco svg").forEach((sv,k)=>{const st=sv.querySelector(".st");st.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1100,delay:k*120,easing:EZ,fill:"backwards"});
 sv.querySelectorAll(".lf").forEach((l,i)=>l.animate([{transform:"scale(0)"},{transform:"scale(1)"}],{duration:560,delay:200+k*120+i*70,easing:EZ,fill:"backwards"}));});

/* cascata ao rolar (33) */
if(!RM&&"IntersectionObserver" in window){
 const els=$$(".rv"),vh=innerHeight,now=[],lat=[];
 els.forEach(e=>(e.getBoundingClientRect().top<vh?now:lat).push(e));
 now.forEach((e,i)=>up(e,(hero?380:0)+i*70,600));
 lat.forEach(e=>e.style.opacity=0);
 const io=new IntersectionObserver(es=>{let k=0;es.forEach(en=>{if(!en.isIntersecting)return;const e=en.target;io.unobserve(e);e.style.opacity="";up(e,Math.min(k++,6)*70,600);});},{threshold:.05});
 lat.forEach(e=>io.observe(e));
}

/* filtro de categorias da loja */
const chips=$(".chips");
if(chips){
 const cards=$$(".pgrid .card"),desc=$(".catd");
 chips.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const c=b.dataset.cat;
  chips.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  if(desc)desc.textContent=b.dataset.desc||"";
  let k=0;cards.forEach(card=>{const show=c==="todos"||card.dataset.cat===c;card.hidden=!show;if(show&&!RM)up(card,Math.min(k++,8)*50,500);});
  try{history.replaceState(null,"",c==="todos"?location.pathname:"#"+c);}catch(_){}
 });
 const h=location.hash.slice(1),b=h&&chips.querySelector(`[data-cat="${CSS.escape(h)}"]`);if(b)b.click();
}

/* produto: quantidade, formulário e mensagem do WhatsApp */
const form=$("#f-pedido");
if(form){
 const P=JSON.parse($("#pdata").textContent),S={qty:1};
 const money=v=>"R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:2});
 const val=id=>$("#"+id).value.trim();
 function msg(){let t="Olá, Ghiro! Quero finalizar este pedido feito no site:\n\n*Produto:* "+P.n+" (cód. "+P.id+")\n*Quantidade:* "+S.qty+(P.p==null?"\n*Preço:* a combinar":"\n*Total no site:* "+money(P.p*S.qty));
  const f={nome:val("f-nome"),tel:val("f-tel"),end:val("f-end"),cartao:val("f-cartao")};
  if(f.nome||f.tel||f.end||f.cartao)t+="\n";
  if(f.nome)t+="\n*Nome:* "+f.nome;if(f.tel)t+="\n*Telefone:* "+f.tel;if(f.end)t+="\n*"+P.lEnd+":* "+f.end;if(f.cartao)t+="\n*"+P.lCartao+":* "+f.cartao;return t;}
 function sync(){const t=msg();$("#msg").textContent=t;$("#wa-go").href="https://wa.me/"+P.wa+"?text="+encodeURIComponent(t);}
 $(".qty").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;S.qty=Math.max(1,Math.min(20,S.qty+(+b.dataset.q)));$("#q-n").textContent=S.qty;
  const tt=$("#q-t");if(tt){tt.textContent=money(P.p*S.qty);if(!RM)tt.animate([{transform:"scale(1.14)"},{transform:"scale(1)"}],{duration:260,easing:EZ});}sync();});
 form.addEventListener("input",sync);form.addEventListener("submit",e=>e.preventDefault());sync();
 /* 43 botão que respira em repouso */
 const go=$("#wa-go");if(!RM&&go){let an=null,idle=performance.now();const stop=()=>{idle=performance.now();if(an){an.cancel();an=null;}};
  d.addEventListener("pointermove",stop);d.addEventListener("keydown",stop);d.addEventListener("scroll",stop,{passive:true});
  setInterval(()=>{if(!an&&performance.now()-idle>3000)an=go.animate([{transform:"scale(1)"},{transform:"scale(1.035)"},{transform:"scale(1)"}],{duration:2400,iterations:Infinity,easing:"ease-in-out"});},400);}
}

/* quem somos: zoom de aproximação no mapa e pino que cai (opção 4) */
const map=$(".map");
if(map&&!RM){const bg=map.querySelector(".map-bg,iframe"),pin=map.querySelector(".pin"),ring=map.querySelector(".ring"),lab=map.querySelector(".map-l");
 const run=()=>{if(bg)bg.animate([{transform:"scale(2.6)",filter:"blur(7px)",opacity:.5},{transform:"scale(1)",filter:"blur(0)",opacity:1}],{duration:1300,easing:EZ,fill:"backwards"});
  if(pin)pin.animate([{transform:"translateY(-140px) rotate(-45deg)",opacity:0},{transform:"translateY(5px) rotate(-45deg)",opacity:1,offset:.7},{transform:"translateY(0) rotate(-45deg)",opacity:1}],{duration:620,delay:1000,easing:EZ,fill:"backwards"});
  if(ring)ring.animate([{transform:"scale(.6)",opacity:.8},{transform:"scale(3.2)",opacity:0}],{duration:900,delay:1560,iterations:2,easing:"ease-out"});
  if(lab)lab.animate([{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:600,delay:1500,easing:EZ,fill:"backwards"});};
 const mo=new IntersectionObserver(es=>{if(es[0].isIntersecting){mo.disconnect();run();}},{threshold:.3});mo.observe(map);}
}

/* crédito Neon Scripts: o letreiro liga ao aparecer e o olho pisca de vez em quando (parado com menos movimento) */
(function () {
  var ns = document.querySelector(".ns"); if (!ns || !("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var t = null, vis = false;
  function blink() { ns.classList.add("fecha"); setTimeout(function () { ns.classList.remove("fecha"); }, 130); }
  function loop() { t = setTimeout(function () { if (vis && !document.hidden) blink(); loop(); }, 2600 + Math.random() * 3400); }
  new IntersectionObserver(function (es) {
    vis = es[0].isIntersecting;
    if (vis && !ns.classList.contains("on")) { ns.classList.add("on"); loop(); }
  }).observe(ns);
})();

/* página de opções: menus de exemplo (M1–M8) */
document.querySelectorAll(".mx-b").forEach(function (b) {
  var f = b.closest(".mx"), fr = b.closest(".op-f") || f;
  b.addEventListener("click", function () { var o = fr.classList.toggle("open"); b.setAttribute("aria-expanded", o); b.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu"); });
  f.querySelectorAll(".mx-s").forEach(function (s) { s.addEventListener("click", function () { fr.classList.remove("open"); b.setAttribute("aria-expanded", false); }); });
  f.querySelectorAll(".mx-p a").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); });
    var im = f.querySelector(".mx-img img"); if (im) a.addEventListener("mouseenter", function () { im.src = a.dataset.img; }); });
});
