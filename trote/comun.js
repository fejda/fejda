// Trote · opción V: zapatilla que gira, colores y bolsa con total
const VOLVER="../index.html";
document.querySelectorAll("[data-volver]").forEach(a=>{a.href=VOLVER;a.addEventListener("click",e=>{if(window.name==="modelo-frank"&&parent!==window){e.preventDefault();parent.postMessage("cerrar-modelo","*")}})});
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>1-Math.pow(1-t,3);
const fmt=n=>"$"+n.toLocaleString("es-CO");
const N=72;
const COLORES=[
 {k:"arena",n:"Arena",c:"#E8B4AE",p:289000,lugar:"playa",donde:"Para la playa",f:"Color claro que no guarda el calor. Hecha para trotar temprano en la arena."},
 {k:"noche",n:"Noche",c:"#1E7FB8",p:289000,lugar:"lluvia",donde:"Para la noche",f:"Azul profundo para correr cuando ya prendieron las luces de la calle."},
 {k:"calle",n:"Calle",c:"#3A3A3A",p:309000,lugar:"techo",donde:"Para la ciudad",f:"Gris carbón que aguanta el polvo de todos los días sin verse sucia."}];
const TALLAS=[36,37,38,39,40,41,42,43,44];
const CREDITOS=`Modelo 3D «Materials Variants Shoe» de Shopify, licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</a>. Lo separé en piezas y lo renderizé en Blender para esta página.`;
$$("[data-creditos]").forEach(e=>e.innerHTML=CREDITOS);
const aparece=()=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ver");ob.unobserve(e.target)}}),{rootMargin:"0px 0px -12% 0px"});$$(".aparece").forEach(el=>quieto?el.classList.add("ver"):ob.observe(el))};
function video(el){const chico=innerWidth<760;const base=el.dataset.v;el.poster=`img/${base}-poster.webp`;if(quieto)return;
 el.src=`img/${base}${chico?"-s":""}.mp4`;el.muted=true;el.loop=true;el.playsInline=true;el.setAttribute("playsinline","");
 const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)el.play().catch(()=>{});else el.pause()}),{threshold:.05});ob.observe(el)}
$$("video[data-v]").forEach(video);

// ---- zapatilla: 72 ángulos por color, ya decodificados antes de mostrarse ----
const marcos={};let sucio=true;
function llena(k,desde=0){if(marcos[k])return;marcos[k]=[];const orden=[...Array(N).keys()].sort((a,b)=>Math.min(Math.abs(a-desde),N-Math.abs(a-desde))-Math.min(Math.abs(b-desde),N-Math.abs(b-desde)));
 for(const i of orden){const im=new Image();im.decoding="async";im.onload=()=>im.decode().then(()=>{im.listo=true;sucio=true},()=>{im.listo=true});im.src=`img/${k}/${String(i).padStart(2,"0")}.webp`;marcos[k][i]=im}}
function lienzo(c){return{c,x:c.getContext("2d"),dib:""}}
function pinta(L,k,a){const m=marcos[k];if(!m)return;const i=((Math.round(a/5)%N)+N)%N;let j=-1;
 for(let d=0;d<N/2;d++){const A=m[(i+d)%N],B=m[(i-d+N)%N];if(A&&A.listo){j=(i+d)%N;break}if(B&&B.listo){j=(i-d+N)%N;break}}
 if(j<0||L.dib===k+j)return;L.x.clearRect(0,0,L.c.width,L.c.height);L.x.drawImage(m[j],0,0,L.c.width,L.c.height);L.dib=k+j}
// giro que nunca se reinicia: el ángulo sigue al cambiar de color y se puede arrastrar
function giro(el,{vel=24}={}){const g={a:0,vel,base:vel,arr:null};
 el.addEventListener("pointerdown",e=>{g.arr={x:e.clientX,a:g.a,t:performance.now(),v:0};el.setPointerCapture(e.pointerId)});
 el.addEventListener("pointermove",e=>{if(!g.arr)return;const now=performance.now(),na=g.arr.a-(e.clientX-g.arr.x)*.6;g.arr.v=(na-g.a)/Math.max(1,now-g.arr.t)*1000;g.arr.t=now;g.a=na});
 const suelta=()=>{if(!g.arr)return;g.vel=Math.max(-240,Math.min(240,g.arr.v||g.base));g.arr=null};el.addEventListener("pointerup",suelta);el.addEventListener("pointercancel",suelta);
 g.paso=dt=>{if(!g.arr&&!quieto){g.vel+=(g.base-g.vel)*(1-Math.exp(-dt*1.6));g.a+=g.vel*dt}};return g}

// ---- bolsa con total ----
const bolsa=[];const META=400000;const avisos=[];
function agrega(color,talla,cant=1){const k=color.k+"-"+talla;const ya=bolsa.find(x=>x.id===k);if(ya)ya.q+=cant;else bolsa.push({id:k,color,talla,q:cant});pintaBolsa(true)}
function cambia(id,d){const x=bolsa.find(b=>b.id===id);if(!x)return;x.q+=d;if(x.q<=0)bolsa.splice(bolsa.indexOf(x),1);pintaBolsa(false)}
function totales(){let t=0,n=0;bolsa.forEach(b=>{t+=b.color.p*b.q;n+=b.q});return{t,n}}
function pintaBolsa(nuevo){const {t,n}=totales();
 $$("[data-cuenta]").forEach(e=>e.textContent=n);$$("[data-total]").forEach(e=>e.textContent=fmt(t));$$("[data-hay]").forEach(e=>e.classList.toggle("hay",n>0));
 const f=Math.min(1,t/META);$$("[data-llenado]").forEach(e=>e.style.transform=`scaleX(${f})`);
 $$("[data-falta]").forEach(e=>e.textContent=n===0?"Envío gratis desde "+fmt(META):f>=1?"Tu envío es gratis":"Te faltan "+fmt(META-t)+" para el envío gratis");
 const L=$("#bolsaLista");if(L){L.innerHTML="";if(!n)L.innerHTML=`<li class="vacio">Tu bolsa está vacía.</li>`;
  bolsa.forEach(b=>{const li=document.createElement("li");li.innerHTML=`<span class="pun" style="--c:${b.color.c}"></span><span class="pn">Trote ${b.color.n}<small>Talla ${b.talla}, ${fmt(b.color.p)} cada par</small></span><span class="cant"><button type="button" aria-label="Quitar un par">−</button><b>${b.q}</b><button type="button" aria-label="Agregar otro par">+</button></span><span class="pt">${fmt(b.color.p*b.q)}</span>`;
   const [m,p]=li.querySelectorAll("button");m.onclick=()=>cambia(b.id,-1);p.onclick=()=>cambia(b.id,1);L.append(li)})}
 const nota=$("#bolsaNota");if(nota)nota.textContent="";if(nuevo)avisos.forEach(a=>a())}
function listoComprar(){const b=$("#comprar");if(b)b.addEventListener("click",()=>{$("#bolsaNota").textContent=totales().n?"Esta es una página de muestra. En una tienda real, aquí pagarías o el pedido llegaría al WhatsApp de la tienda.":"Primero agrega un par a tu bolsa."})}
function selectorTallas(cont,alElegir){let t=null;TALLAS.forEach(x=>{const b=document.createElement("button");b.type="button";b.textContent=x;b.setAttribute("aria-pressed","false");b.onclick=()=>{t=x;[...cont.children].forEach(c=>c.setAttribute("aria-pressed",c===b));alElegir&&alElegir(x)};cont.append(b)});return()=>t}
