// Detalles de amor (demos): volver a la página principal, música de fondo y sonidos hechos con código
const VOLVER = "../index.html";
document.querySelectorAll("[data-volver]").forEach(a => {
  a.href = VOLVER;
  a.addEventListener("click", e => { if (window.name === "modelo-frank" && parent !== window) { e.preventDefault(); parent.postMessage("cerrar-modelo", "*") } })
});
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const espera = ms => new Promise(r => setTimeout(r, ms));

// ---- música: una pista propia que sube despacio; el botón de la esquina la silencia ----
const Musica = {
  audio: null, on: false,
  iniciar(src, vol = .7) {
    if (this.audio) return;
    const a = new Audio(src); a.loop = true; a.volume = 0; a.preload = "auto"; this.audio = a;
    a.play().then(() => { this.on = true; this.sube(vol); this.marca() }).catch(() => {});
    const b = $("#sonido"); if (b) b.hidden = false;
  },
  // se arranca en silencio dentro del toque (así el celular deja sonar) y se suelta después
  preparar(src) { if (this.audio) return; const a = new Audio(src); a.loop = true; a.muted = true; a.preload = "auto"; this.audio = a; a.play().catch(() => {}) },
  soltar(vol = .7) { const a = this.audio; if (!a) return; a.currentTime = 0; a.muted = false; a.volume = 0; a.play().catch(() => {}); this.on = true; this.sube(vol); this.marca(); const b = $("#sonido"); if (b) b.hidden = false },
  sube(vol) { const a = this.audio, t0 = performance.now(); const f = t => { const p = lim((t - t0) / 2500); a.volume = vol * p; if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) },
  alterna() {
    if (!this.audio) return;
    if (this.on) { this.audio.pause(); this.on = false } else { this.audio.play(); this.on = true }
    this.silencio = !this.on;
    this.marca();
  },
  marca() { const b = $("#sonido"); if (b) { b.setAttribute("aria-pressed", String(this.on)); b.querySelector("span").textContent = this.on ? "Música" : "Sin música" } }
};
$("#sonido")?.addEventListener("click", () => Musica.alterna());

// ---- sonidos cortos (latido, campanita, tic de proyector, soplo) ----
let AC = null;
function ctx() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)() } catch (e) { } } return AC }
function tono(f, dur, vol = .2, tipo = "sine", t0 = 0, caida = 6) {
  const c = ctx(); if (!c || Musica.silencio) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
  o.type = tipo; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  return o;
}
function ruido(dur, vol = .1, t0 = 0, desde = 400, hasta = 3000) {
  const c = ctx(); if (!c || Musica.silencio) return;
  const n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = b;
  const fl = c.createBiquadFilter(); fl.type = "bandpass"; const t = c.currentTime + t0;
  fl.frequency.setValueAtTime(desde, t); fl.frequency.exponentialRampToValueAtTime(hasta, t + dur); fl.Q.value = 1.2;
  const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  s.connect(fl).connect(g).connect(c.destination); s.start(t);
}
const Sfx = {
  latido(t0 = 0) {
    const c = ctx(); if (!c) return;
    [[0, 1], [.2, .7]].forEach(([d, v]) => { const o = tono(62, .28, .55 * v, "sine", t0 + d); if (o) o.frequency.exponentialRampToValueAtTime(38, c.currentTime + t0 + d + .25) });
  },
  campana(t0 = 0, base = 1318.5) { tono(base, 1.6, .12, "sine", t0); tono(base * 2.01, .9, .05, "sine", t0); tono(base * 3.02, .5, .025, "sine", t0) },
  brillo() { [0, .07, .14, .21].forEach((d, i) => Sfx.campana(d, [1568, 1976, 2349, 3136][i])) },
  tic() { ruido(.04, .25, 0, 2500, 5000) },
  soplo() { ruido(.7, .12, 0, 300, 2400) },
  pop() { const o = tono(520, .12, .12, "triangle"); if (o) o.frequency.exponentialRampToValueAtTime(900, ctx().currentTime + .1) }
};

// estilo de los corazones que suben (lo usan las tres demos)
(() => { const st = document.createElement("style"); st.textContent = `.corazon-sube{position:absolute;bottom:-30px;width:22px;height:20px;pointer-events:none;animation:subeCorazon 5s cubic-bezier(.16,1,.3,1) both;z-index:5}
.corazon-sube::before{content:"";position:absolute;inset:0;background:var(--c);transform:scale(var(--s));clip-path:path("M11 19C4 13 0 9.5 0 5.6 0 2.4 2.4 0 5.5 0 7.6 0 9.6 1.2 11 3 12.4 1.2 14.4 0 16.5 0 19.6 0 22 2.4 22 5.6 22 9.5 18 13 11 19Z")}
@keyframes subeCorazon{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(var(--dx),-90vh);opacity:0}}`; document.head.appendChild(st) })();
// ---- corazones que suben (pocos y solo con transform/opacity) ----
function lluviaCorazones(cont, n = 14, colores = ["#E5485F", "#F6C1CC", "#fff"]) {
  if (quieto || !cont) return;
  for (let i = 0; i < n; i++) {
    const h = document.createElement("i"); h.className = "corazon-sube"; h.setAttribute("aria-hidden", "true");
    const x = Math.random() * 100, s = .5 + Math.random() * .9, dur = 3.5 + Math.random() * 3, del = Math.random() * 1.6;
    h.style.cssText = `left:${x}%;--s:${s};--c:${colores[i % colores.length]};--dx:${(Math.random() * 2 - 1) * 60}px;animation-duration:${dur}s;animation-delay:${del}s`;
    cont.appendChild(h); setTimeout(() => h.remove(), (dur + del) * 1000 + 100);
  }
}
// aparece al entrar en pantalla
const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("ver"); ver.unobserve(e.target) } }), { threshold: .25 });
$$(".aparece").forEach(e => ver.observe(e));
// texto palabra por palabra
function palabras(el) {
  const t = el.textContent.trim().split(/\s+/); el.textContent = "";
  t.forEach((w, i) => { const s = document.createElement("span"); s.className = "pal"; s.textContent = w; s.style.transitionDelay = (i * 55) + "ms"; el.append(s, " ") });
}

// ---- confeti en un lienzo propio: se dibuja solo mientras hay papelitos cayendo ----
const Confeti = (() => {
  let cv = null, cx = null, piezas = [], vivo = false;
  const COL = ["#FF5D73", "#FFC93C", "#3EC1D3", "#7B61FF", "#4ADE80", "#FF9F45", "#fff"];
  function prepara() {
    if (cv) return; cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70";
    document.body.appendChild(cv); cx = cv.getContext("2d"); ajusta(); addEventListener("resize", ajusta);
  }
  function ajusta() { const r = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * r; cv.height = innerHeight * r; cx.setTransform(r, 0, 0, r, 0, 0) }
  function lanza(x = innerWidth / 2, y = innerHeight * .6, n = 120, fuerza = 1) {
    if (quieto) return; prepara();
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - .5) * 1.6, v = (6 + Math.random() * 9) * fuerza;
      piezas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6.28, vr: (Math.random() - .5) * .35, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, c: COL[i % COL.length], t: 0, f: Math.random() * 6.28 });
    }
    if (piezas.length > 420) piezas.splice(0, piezas.length - 420);
    if (!vivo) { vivo = true; requestAnimationFrame(cuadro) }
  }
  function lluvia(n = 160) { if (quieto) return; prepara(); for (let i = 0; i < n; i++) piezas.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6, vx: (Math.random() - .5) * 2, vy: 1 + Math.random() * 2, r: Math.random() * 6.28, vr: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8, c: COL[i % COL.length], t: 0, f: Math.random() * 6.28 }); if (!vivo) { vivo = true; requestAnimationFrame(cuadro) } }
  function cuadro() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    piezas = piezas.filter(p => p.y < innerHeight + 40);
    for (const p of piezas) {
      p.t++; p.vx *= .985; p.vy = Math.min(p.vy + .22, 4.2); p.x += p.vx + Math.sin(p.f + p.t * .08) * .6; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.scale(1, Math.cos(p.t * .12 + p.f)); cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
    }
    if (piezas.length) requestAnimationFrame(cuadro); else { vivo = false; cx.clearRect(0, 0, innerWidth, innerHeight) }
  }
  return { lanza, lluvia };
})();
Sfx.trompeta = () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { tono(f, .35, .09, "sawtooth", i * .09); tono(f * 2, .3, .03, "sine", i * .09) }) };
Sfx.globo = () => { ruido(.12, .5, 0, 800, 6000); tono(180, .12, .2, "sine") };
Sfx.sopla = () => ruido(.9, .18, 0, 200, 1500);
// ---- pétalos que caen (pocos, solo transform/opacity) ----
(() => { const st = document.createElement("style"); st.textContent = `.petalo-cae{position:fixed;top:-30px;width:14px;height:18px;border-radius:80% 10% 80% 10%;pointer-events:none;z-index:4;animation:caePetalo 9s linear both;opacity:.9}
@keyframes caePetalo{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--dx),110vh) rotate(var(--g))}}`; document.head.appendChild(st) })();
function petalos(n = 10, colores = ["#F4B6C2", "#F7D6DC", "#fff"]) {
  if (quieto) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"); p.className = "petalo-cae"; p.setAttribute("aria-hidden", "true");
    const dur = 7 + Math.random() * 6, del = Math.random() * 4;
    p.style.cssText = `left:${Math.random() * 100}vw;background:${colores[i % colores.length]};--dx:${(Math.random() * 2 - 1) * 120}px;--g:${(Math.random() * 2 - 1) * 540}deg;animation-duration:${dur}s;animation-delay:${del}s;transform:scale(${.6 + Math.random() * .7})`;
    document.body.appendChild(p); setTimeout(() => p.remove(), (dur + del) * 1000 + 100);
  }
}
const ESCALA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
Sfx.flor = (i = 0) => { const f = ESCALA[i % ESCALA.length]; tono(f, 1.4, .09, "sine"); tono(f * 2, .7, .03, "sine"); tono(f * 1.5, 1, .02, "triangle", .04) };
