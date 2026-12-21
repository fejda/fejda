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
  sube(vol) { const a = this.audio, t0 = performance.now(); const f = t => { const p = lim((t - t0) / 2500); a.volume = vol * p; if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) },
  alterna() {
    if (!this.audio) return;
    if (this.on) { this.audio.pause(); this.on = false } else { this.audio.play(); this.on = true }
    this.marca();
  },
  marca() { const b = $("#sonido"); if (b) { b.setAttribute("aria-pressed", String(this.on)); b.querySelector("span").textContent = this.on ? "Música" : "Sin música" } }
};
$("#sonido")?.addEventListener("click", () => Musica.alterna());

// ---- sonidos cortos (latido, campanita, tic de proyector, soplo) ----
let AC = null;
function ctx() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)() } catch (e) { } } return AC }
function tono(f, dur, vol = .2, tipo = "sine", t0 = 0, caida = 6) {
  const c = ctx(); if (!c || (Musica.audio && !Musica.on)) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
  o.type = tipo; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  return o;
}
function ruido(dur, vol = .1, t0 = 0, desde = 400, hasta = 3000) {
  const c = ctx(); if (!c || (Musica.audio && !Musica.on)) return;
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
