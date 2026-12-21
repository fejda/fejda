// Encino · versiones J, K y L: datos, carta y pedido con total
const VOLVER="../index.html";
document.querySelectorAll("[data-volver]").forEach(a=>{a.href=VOLVER;a.addEventListener("click",e=>{if(window.name==="modelo-frank"&&parent!==window){e.preventDefault();parent.postMessage("cerrar-modelo","*")}})});
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CARTA={
"Del horno":[
 {n:"Margarita",p:34000,d:"Tomate, mozzarella fresca y albahaca del huerto",f:"margarita"},
 {n:"Pizza de rúgula",p:42000,d:"Rúgula, queso en lascas y ralladura de limón",f:"rugula"},
 {n:"Pan de la casa",p:12000,d:"Masa madre que sale caliente cada hora",f:"panes"}],
"A la brasa":[
 {n:"Mazorca a la brasa",p:16000,d:"Mantequilla de hierbas y sal rosada",f:"maiz"}],
"Pasta fresca":[
 {n:"Pappardelle de hongos",p:39000,d:"Champiñones salteados, salvia y queso rallado",f:"pappardelle"},
 {n:"Pasta al pesto",p:36000,d:"Lazos, pesto de albahaca y tomate cherry",f:"pesto"}],
"Postre":[
 {n:"Manzana al horno",p:18000,d:"Rellena de canela, sale tibia del horno",f:"manzana"}]};
const PLATOS=Object.entries(CARTA).flatMap(([g,items])=>items.map(it=>({...it,g})));
const fmt=n=>"$"+n.toLocaleString("es-CO");
const CREDITOS=`Fotos CC0 de Unsplash publicadas en Wikimedia Commons: Michael Browning (cocina), Annie Spratt (mesa servida), Paweł Wojciechowski (bistró al sol), Thomas Schweighofer (margarita), Brenan Greene (pizza de rúgula), Drew Coffman (panes), Dragne Marius (mazorca), Eaters Collective (pappardelle y pasta al pesto) y Rocío Pérez Rodríguez (manzana al horno). El video de la portada está hecho para esta página a partir de su foto.`;
$$("[data-creditos]").forEach(e=>e.innerHTML=CREDITOS);
const aparece=()=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ver");ob.unobserve(e.target)}}),{rootMargin:"0px 0px -12% 0px"});$$(".aparece").forEach(el=>quieto?el.classList.add("ver"):ob.observe(el))};
function video(el){const chico=innerWidth<760;const base=el.dataset.v;el.poster=`img/${base}-poster.webp`;
  if(quieto)return;
  el.src=`img/${base}${chico?"-s":""}.mp4`;el.muted=true;el.loop=true;el.playsInline=true;el.setAttribute("playsinline","");
  const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)el.play().catch(()=>{});else el.pause()}),{threshold:.05});ob.observe(el)}
$$("video[data-v]").forEach(video);
const suave=(k=9)=>{let y=scrollY,t=performance.now();return{paso(now){const dt=Math.min(64,now-t)/1000;t=now;const m=scrollY;y+=(m-y)*(1-Math.exp(-dt*k));if(Math.abs(m-y)<.1)y=m;return y}}};
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ez=t=>1-Math.pow(1-t,3);

// ---- pedido: se suma solo ----
const pedido=new Map();
const avisos=[];
function enPedido(n){return pedido.get(n)?.q||0}
function suma(it,d=1){const q=enPedido(it.n)+d;if(q<=0)pedido.delete(it.n);else pedido.set(it.n,{it,q});pintaPedido(it.n,d)}
function totalPedido(){let t=0,n=0;for(const {it,q} of pedido.values()){t+=it.p*q;n+=q}return {t,n}}
function pintaPedido(nombre,d){
 const {t,n}=totalPedido();
 $$("[data-cuenta]").forEach(e=>e.textContent=n);
 $$("[data-total]").forEach(e=>e.textContent=fmt(t));
 $$("[data-hay]").forEach(e=>e.classList.toggle("hay",n>0));
 const L=$("#pedidoLista");
 if(L){L.innerHTML="";if(!n)L.innerHTML=`<li class="vacio">Todavía no agregas platos.</li>`;
  for(const {it,q} of pedido.values()){const li=document.createElement("li");
   li.innerHTML=`<img src="img/${it.f}-s.webp" alt=""><span class="pn">${it.n}<small>${fmt(it.p)} cada uno</small></span><span class="cant"><button type="button" aria-label="Quitar uno de ${it.n}">−</button><b>${q}</b><button type="button" aria-label="Agregar otro ${it.n}">+</button></span><span class="pt">${fmt(it.p*q)}</span>`;
   const [m,p]=li.querySelectorAll("button");m.addEventListener("click",()=>suma(it,-1));p.addEventListener("click",()=>suma(it,1));L.append(li)}}
 $$("[data-plato]").forEach(b=>{const q=enPedido(b.dataset.plato);b.classList.toggle("dentro",q>0);const s=b.querySelector("[data-q]");if(s)s.textContent=q?`En tu pedido: ${q}`:"Agregar al pedido"});
 const nota=$("#pedidoNota");if(nota)nota.textContent="";
 if(nombre&&d>0)avisos.forEach(f=>f(nombre));
}
function botonAgregar(it,clase="agrega"){const b=document.createElement("button");b.type="button";b.className=clase;b.dataset.plato=it.n;b.innerHTML=`<span data-q>Agregar al pedido</span>`;b.addEventListener("click",e=>{e.stopPropagation();suma(it,1)});return b}
function listoPedir(){const btn=$("#pedir");if(!btn)return;btn.addEventListener("click",()=>{const {n}=totalPedido();$("#pedidoNota").textContent=n?"Esta es una página de muestra. En una página real, el pedido llegaría al WhatsApp del restaurante con estos platos y el total.":"Primero agrega al menos un plato."})}
