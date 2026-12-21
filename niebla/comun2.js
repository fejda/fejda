// Niebla · opciones D, E y F: datos y piezas comunes
const VOLVER="../index.html";
document.querySelectorAll("[data-volver]").forEach(a=>{a.href=VOLVER;a.addEventListener("click",e=>{if(window.name==="modelo-frank"&&parent!==window){e.preventDefault();parent.postMessage("cerrar-modelo","*")}})});
const quieto=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CARTA={
"Calientes":[
 {n:"Tinto",p:"4.500",d:"Taza corta, tueste medio, como en casa",f:"tinto"},
 {n:"Espresso",p:"6.000",d:"Treinta mililitros, crema espesa",f:"extraccion"},
 {n:"Capuchino",p:"8.900",d:"Espresso doble, espuma alta y canela",f:"espuma"},
 {n:"Latte",p:"8.500",d:"Leche cremada y un dibujo encima",f:"leche"},
 {n:"Filtrado del día",p:"9.000",d:"Chemex o goteo, origen que cambia cada semana",f:"chemex"},
 {n:"Café de greca",p:"5.500",d:"Fuerte, servido en pocillo",f:"moka"}],
"Fríos":[
 {n:"Café helado",p:"10.500",d:"Espresso, leche fría y hielo",f:"helado"},
 {n:"Cold brew",p:"9.500",d:"Dieciocho horas de reposo en frío",f:"coldbrew"}],
"Para acompañar":[
 {n:"Torta de café",p:"7.500",d:"Miga húmeda y azúcar morena tostada",f:"ponque"},
 {n:"Almojábana",p:"4.200",d:"Recién horneada",f:"almojabana"},
 {n:"Pandebono",p:"4.000",d:"Maíz, yuca y queso",f:"pandebono"}]};
const CREDITOS=`Página de muestra: el café, los productos y los precios son de ejemplo. · <a href="../licencias.html" target="_top">Licencias</a>`;
$$("[data-creditos]").forEach(e=>e.innerHTML=CREDITOS);
const aparece=()=>{const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ver");ob.unobserve(e.target)}}),{rootMargin:"0px 0px -12% 0px"});$$(".aparece").forEach(el=>quieto?el.classList.add("ver"):ob.observe(el))};
function video(el){const chico=innerWidth<760;const base=el.dataset.v;el.poster=`img/${base}-poster.webp`;
  if(quieto){return}
  el.src=`img/${base}${chico?"-s":""}.mp4`;el.muted=true;el.loop=true;el.playsInline=true;el.setAttribute("playsinline","");
  const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)el.play().catch(()=>{});else el.pause()}),{threshold:.05});ob.observe(el)}
$$("video[data-v]").forEach(video);
const suave=(k=9)=>{let y=scrollY,m=y,t=performance.now();return{meta:()=>m=scrollY,paso(now){const dt=Math.min(64,now-t)/1000;t=now;m=scrollY;y+=(m-y)*(1-Math.exp(-dt*k));if(Math.abs(m-y)<.1)y=m;return y}}};
