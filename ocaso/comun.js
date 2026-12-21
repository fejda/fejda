// Ocaso: utilidades comunes de las opciones (volver, bolsa con total, créditos)
const VOLVER="../index.html";
document.querySelectorAll("[data-volver]").forEach(a=>{a.href=VOLVER;a.addEventListener("click",e=>{if(window.name==="modelo-frank"&&parent!==window){e.preventDefault();parent.postMessage("cerrar-modelo","*")}})});
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const lim=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=t=>{t=lim(t);return t*t*(3-2*t)};
const fmt=n=>"$"+n.toLocaleString("es-CO");
const MONT={oro:{n:"Oro",c:"#D9A35E"},plata:{n:"Plata",c:"#C9CDD6"},negro:{n:"Negro",c:"#222"}};
const LENTE={rosa:{n:"Rosa",c:"#E0637A"},azul:{n:"Azul",c:"#3F86F2"},humo:{n:"Humo",c:"#4A4541"}};
const PRECIO={oro:229000,plata:209000,negro:199000};
const ESTILOS=[
 {k:"atardecer",n:"Atardecer",m:"oro",l:"rosa",foto:"playa",frase:"Montura dorada y lente rosa para la playa a última hora."},
 {k:"mar",n:"Mar",m:"plata",l:"azul",foto:"orilla",frase:"Montura plateada y lente azul que corta el reflejo del agua."},
 {k:"noche",n:"Noche",m:"negro",l:"humo",foto:"bogota",frase:"Montura negra y lente humo para la ciudad y la carretera."}];
const FOTOS={playa:"Playa al atardecer, de April Morales",orilla:"Orilla vista desde arriba, de Matthew Kane",piscina:"Piscina junto al mar, de Alex Wong",bogota:"Bogotá de noche, de AltaGamba"};
const CREDITOS=`Modelo 3D «Sunglasses» del Khronos Group, creado por Eric Chadwick (Darmstadt Graphics Group), licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</a>; lo separé en piezas y lo renderizé en Blender para esta página. Fotos con licencia CC0 publicadas en Unsplash: ${Object.values(FOTOS).join("; ")}.`;
$$("[data-creditos]").forEach(e=>e.innerHTML=CREDITOS);
const aparece=()=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ver");ob.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px"});$$(".aparece").forEach(el=>quieto?el.classList.add("ver"):ob.observe(el))};
// ---- bolsa con total ----
const bolsa=[];const META=350000;const avisos=[];
const nombre=(m,l)=>`Ocaso ${MONT[m].n} con lente ${LENTE[l].n.toLowerCase()}`;
function agrega(m,l,cant=1){const id=m+"-"+l;const ya=bolsa.find(x=>x.id===id);if(ya)ya.q+=cant;else bolsa.push({id,m,l,q:cant});pintaBolsa(true)}
function mueveCant(id,d){const x=bolsa.find(b=>b.id===id);if(!x)return;x.q+=d;if(x.q<=0)bolsa.splice(bolsa.indexOf(x),1);pintaBolsa(false)}
function totales(){let t=0,n=0;bolsa.forEach(b=>{t+=PRECIO[b.m]*b.q;n+=b.q});return{t,n}}
function pintaBolsa(nuevo){const {t,n}=totales();
 $$("[data-cuenta]").forEach(e=>e.textContent=n);$$("[data-total]").forEach(e=>e.textContent=fmt(t));
 const f=Math.min(1,t/META);$$("[data-llenado]").forEach(e=>e.style.transform=`scaleX(${f})`);
 $$("[data-falta]").forEach(e=>e.textContent=n===0?"Envío gratis desde "+fmt(META):f>=1?"Tu envío es gratis":"Te faltan "+fmt(META-t)+" para el envío gratis");
 const L=$("#bolsaLista");if(L){L.innerHTML="";if(!n)L.innerHTML=`<li class="vacio">Tu bolsa está vacía.</li>`;
  bolsa.forEach(b=>{const li=document.createElement("li");li.innerHTML=`<img src="img/s/${b.m}_${b.l}_0.webp" alt=""><span class="pn">${nombre(b.m,b.l)}<small>${fmt(PRECIO[b.m])} cada par</small></span><span class="cant"><button type="button" aria-label="Quitar un par">−</button><b>${b.q}</b><button type="button" aria-label="Agregar otro par">+</button></span><span class="pt">${fmt(PRECIO[b.m]*b.q)}</span>`;
   const [mn,mx]=li.querySelectorAll("button");mn.onclick=()=>mueveCant(b.id,-1);mx.onclick=()=>mueveCant(b.id,1);L.append(li)})}
 const nota=$("#bolsaNota");if(nota)nota.textContent="";if(nuevo)avisos.forEach(a=>a())}
const BOLSA_HTML=`<div class="velo" id="velo"></div><aside class="cajon" id="cajon" aria-label="Tu bolsa"><header><h2 class="t">Tu bolsa</h2><button class="cerrar" id="cerrar" type="button">Cerrar</button></header><ul id="bolsaLista"></ul><div class="envio"><i data-llenado></i></div><p class="falta" data-falta></p><div class="suma"><span>Total</span><span data-total>$0</span></div><button id="comprar" type="button">Pagar</button><p id="bolsaNota" aria-live="polite"></p></aside>`;
document.body.insertAdjacentHTML("beforeend",BOLSA_HTML);
function montaBolsa(){const cajon=$("#cajon"),velo=$("#velo");const abre=()=>{cajon.classList.add("on");velo.classList.add("on")},cierra=()=>{cajon.classList.remove("on");velo.classList.remove("on")};
 $$("[data-abre-bolsa]").forEach(b=>b.onclick=abre);$("#cerrar").onclick=cierra;velo.onclick=cierra;addEventListener("keydown",e=>{if(e.key==="Escape")cierra()});
 $("#comprar").onclick=()=>{$("#bolsaNota").textContent=totales().n?"Esta es una página de muestra. En una tienda real, aquí pagarías o el pedido llegaría al WhatsApp de la tienda.":"Primero agrega unas gafas a tu bolsa."};
 avisos.push(()=>$$("[data-abre-bolsa]").forEach(b=>{b.classList.remove("salta");void b.offsetWidth;b.classList.add("salta")}));pintaBolsa(false)}
// CSS común de la bolsa (usa las variables de cada página: --fondo, --tinta, --suave, --linea, --acento)
document.head.insertAdjacentHTML("beforeend",`<style>
.salta{animation:salta .5s cubic-bezier(.16,1,.3,1)}@keyframes salta{40%{transform:scale(1.14)}}
.velo{position:fixed;inset:0;background:#0009;z-index:70;opacity:0;pointer-events:none;transition:opacity .4s}.velo.on{opacity:1;pointer-events:auto}
.cajon{position:fixed;top:0;right:0;bottom:0;z-index:80;width:min(430px,100%);background:var(--fondo);color:var(--tinta);padding:22px;display:flex;flex-direction:column;gap:10px;transform:translateX(105%);transition:transform .5s cubic-bezier(.16,1,.3,1)}
.cajon.on{transform:none}.cajon header{display:flex;justify-content:space-between;align-items:center}.cajon h2{font-size:34px}
.cerrar{background:none;border:2px solid var(--linea);border-radius:999px;padding:6px 14px;font-weight:700;color:var(--tinta)}
#bolsaLista{list-style:none;flex:1;overflow:auto;margin:6px 0}
#bolsaLista li{display:grid;grid-template-columns:64px 1fr auto;grid-template-areas:"i n t" "i c t";gap:4px 12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--linea)}
#bolsaLista li.vacio{display:block;color:var(--suave)}
#bolsaLista img{grid-area:i;width:64px;height:auto}
.pn{grid-area:n;font-weight:700;font-size:15px}.pn small{display:block;font-weight:400;color:var(--suave)}
.cant{grid-area:c;display:flex;gap:10px;align-items:center}.cant button{width:30px;height:30px;border-radius:50%;border:2px solid var(--linea);background:none;font-weight:700;color:var(--tinta)}
.pt{grid-area:t;font-weight:700}
.envio{height:8px;background:var(--linea);border-radius:9px;overflow:hidden}.envio i{display:block;height:100%;background:var(--acento);transform-origin:left;transform:scaleX(0);transition:transform .6s cubic-bezier(.16,1,.3,1)}
.falta{font-size:14px;color:var(--suave)}
.suma{display:flex;justify-content:space-between;font-weight:700;font-size:20px;padding:6px 0}
#comprar{background:var(--tinta);color:var(--fondo);border:0;border-radius:14px;padding:15px;font-weight:700;font-size:16px}
#bolsaNota{font-size:14px;color:var(--suave);min-height:1.3em}
.aparece{opacity:0;transform:translateY(24px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}.aparece.ver{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition-duration:.01ms!important}}
</style>`);
