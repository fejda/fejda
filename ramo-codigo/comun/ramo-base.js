// Ramo dibujado con código: se pinta en un lienzo escondido y cada demo lo convierte en letras o en puntos.
// Tipos: 1 papel, 2 tallo, 3 hoja, 4 rosa, 5 lirio, 6 velo de novia, 7 mariposa, 8 lazo
const RAMO_W = 600, RAMO_H = 760;
const TIPO_COLOR = { 1: "#d8bfa0", 2: "#4f8a5b", 3: "#5f9e64", 4: "#e2577a", 5: "#f39ab4", 6: "#fff6ef", 7: "#3d8bff", 8: "#c8325a" };
const ROSAS = [[300, 250, 56], [220, 300, 46], [384, 296, 48], [262, 196, 38], [346, 186, 40], [300, 330, 40]];
const LIRIOS = [[170, 210, 62, -.5], [438, 214, 62, .5], [230, 120, 54, -.2], [372, 112, 54, .25], [300, 90, 50, 0]];
const VELO = [[200, 160], [410, 160], [150, 290], [450, 300], [300, 150], [255, 270], [350, 262]];
function pintaRamo(cx, W, H, modo = "color", t = 1) {
  const s = Math.min(W / RAMO_W, H / RAMO_H), ox = (W - RAMO_W * s) / 2, oy = (H - RAMO_H * s) / 2;
  cx.save(); cx.translate(ox, oy); cx.scale(s, s);
  const id = modo === "id";
  const col = (tipo, c) => id ? `rgb(${tipo * 30},0,0)` : c;
  // papel de atrás
  cx.fillStyle = col(1, "#b9966f");
  cx.beginPath(); cx.moveTo(120, 330); cx.lineTo(300, 720); cx.lineTo(480, 330); cx.lineTo(420, 370); cx.lineTo(300, 300); cx.lineTo(180, 370); cx.closePath(); cx.fill();
  // tallos
  cx.strokeStyle = col(2, "#4f8a5b"); cx.lineWidth = 7; cx.lineCap = "round";
  [...ROSAS, ...LIRIOS].forEach(([x, y]) => { cx.beginPath(); cx.moveTo(300, 640); cx.quadraticCurveTo((x + 300) / 2, (y + 640) / 2 + 40, x, y); cx.stroke() });
  // hojas
  const hoja = (x, y, r, a, c) => { cx.save(); cx.translate(x, y); cx.rotate(a); cx.fillStyle = col(3, c); cx.beginPath(); cx.ellipse(0, -r, r * .32, r, 0, 0, 6.29); cx.fill(); cx.restore() };
  hoja(240, 400, 70, -.9, "#5f9e64"); hoja(360, 400, 70, .9, "#5f9e64"); hoja(210, 340, 60, -1.3, "#4c8a56"); hoja(390, 338, 60, 1.3, "#4c8a56"); hoja(300, 380, 60, 0, "#6aa86c");
  // lirios
  LIRIOS.forEach(([x, y, r, a]) => {
    cx.save(); cx.translate(x, y); cx.rotate(a);
    for (let k = 0; k < 6; k++) {
      cx.save(); cx.rotate(k * Math.PI / 3 + .2);
      if (!id) { const g = cx.createLinearGradient(0, 0, 0, -r); g.addColorStop(0, "#c93b6a"); g.addColorStop(.6, "#f39ab4"); g.addColorStop(1, "#fff0f4"); cx.fillStyle = g } else cx.fillStyle = col(5);
      cx.beginPath(); cx.moveTo(0, 0); cx.quadraticCurveTo(r * .32, -r * .5, 0, -r); cx.quadraticCurveTo(-r * .32, -r * .5, 0, 0); cx.fill();
      if (!id) { cx.fillStyle = "#8a1f45"; for (let q = 0; q < 4; q++) { cx.beginPath(); cx.arc((q % 2 ? 3 : -3), -r * (.2 + q * .1), 2.2, 0, 6.29); cx.fill() } }
      cx.restore();
    }
    cx.strokeStyle = col(5, "#e9d7a0"); cx.lineWidth = 2;
    for (let k = 0; k < 6; k++) { const b = k * 1.05; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(Math.cos(b) * r * .45, Math.sin(b) * r * .45); cx.stroke(); cx.fillStyle = col(5, "#e3742f"); cx.beginPath(); cx.ellipse(Math.cos(b) * r * .45, Math.sin(b) * r * .45, 4, 2.5, b, 0, 6.29); cx.fill() }
    cx.restore();
  });
  // rosas: anillos de pétalos, de afuera hacia adentro
  ROSAS.forEach(([x, y, r], i) => {
    const tonos = i % 2 ? ["#f7c4d0", "#ef93a8", "#d9607a", "#a8344f"] : ["#f19bb0", "#e2577a", "#c23a5e", "#7d2038"];
    for (let k = 0; k < 4; k++) {
      const rr = r * (1 - k * .22), n = 7 - k;
      cx.fillStyle = col(4, tonos[k]);
      for (let q = 0; q < n; q++) { const a = q * 6.283 / n + k * .5; cx.beginPath(); cx.ellipse(x + Math.cos(a) * rr * .45, y + Math.sin(a) * rr * .45, rr * .55, rr * .42, a, 0, 6.29); cx.fill() }
    }
    cx.fillStyle = col(4, tonos[3]); cx.beginPath(); cx.arc(x, y, r * .16, 0, 6.29); cx.fill();
  });
  // velo de novia
  cx.fillStyle = col(6, "#fff6ef");
  VELO.forEach(([x, y]) => { for (let q = 0; q < 14; q++) { const a = q * 2.4, d = 4 + q * 1.5; cx.beginPath(); cx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 3.2, 0, 6.29); cx.fill() } });
  // papel de adelante
  if (!id) { const g = cx.createLinearGradient(110, 0, 490, 0); g.addColorStop(0, "#cda77d"); g.addColorStop(.5, "#ead1ad"); g.addColorStop(1, "#b88e62"); cx.fillStyle = g } else cx.fillStyle = col(1);
  cx.beginPath(); cx.moveTo(100, 380); cx.lineTo(300, 730); cx.lineTo(500, 380); cx.quadraticCurveTo(440, 450, 300, 470); cx.quadraticCurveTo(160, 450, 100, 380); cx.fill();
  // lazo
  cx.fillStyle = col(8, "#c8325a");
  cx.beginPath(); cx.moveTo(300, 610); cx.bezierCurveTo(250, 570, 220, 610, 250, 630); cx.closePath(); cx.fill();
  cx.beginPath(); cx.moveTo(300, 610); cx.bezierCurveTo(350, 570, 380, 610, 350, 630); cx.closePath(); cx.fill();
  cx.beginPath(); cx.arc(300, 612, 11, 0, 6.29); cx.fill();
  cx.lineWidth = 9; cx.strokeStyle = col(8, "#c8325a"); cx.beginPath(); cx.moveTo(296, 618); cx.lineTo(270, 690); cx.moveTo(304, 618); cx.lineTo(330, 694); cx.stroke();
  // mariposa
  cx.save(); cx.translate(470, 120); cx.rotate(-.3);
  const ala = (sx, sy, rx, ry, c1, c2) => { if (!id) { const g = cx.createRadialGradient(sx * .3, sy * .3, 2, sx, sy, rx); g.addColorStop(0, c1); g.addColorStop(1, c2); cx.fillStyle = g } else cx.fillStyle = col(7); cx.beginPath(); cx.ellipse(sx, sy, rx, ry, sx > 0 ? .5 : -.5, 0, 6.29); cx.fill() };
  ala(-22, -14, 28, 20, "#9fd0ff", "#1f5fd6"); ala(22, -14, 28, 20, "#9fd0ff", "#1f5fd6"); ala(-16, 14, 18, 14, "#7bb8ff", "#1a49a8"); ala(16, 14, 18, 14, "#7bb8ff", "#1a49a8");
  cx.fillStyle = col(7, "#0d1a33"); cx.beginPath(); cx.ellipse(0, 0, 4, 22, 0, 0, 6.29); cx.fill();
  cx.restore();
  cx.restore();
  return { s, ox, oy };
}
// lienzo escondido con el ramo; devuelve los píxeles de color y de tipo
function muestraRamo(W, H) {
  const a = document.createElement("canvas"); a.width = W; a.height = H; const ca = a.getContext("2d", { willReadFrequently: true });
  pintaRamo(ca, W, H, "color");
  const b = document.createElement("canvas"); b.width = W; b.height = H; const cb = b.getContext("2d", { willReadFrequently: true });
  pintaRamo(cb, W, H, "id");
  return { W, H, color: ca.getImageData(0, 0, W, H).data, tipo: cb.getImageData(0, 0, W, H).data };
}
function tipoEn(m, x, y) { const i = (y * m.W + x) * 4; if (m.tipo[i + 3] < 60) return 0; return Math.max(1, Math.min(8, Math.round(m.tipo[i] / 30))) }
function colorEn(m, x, y) { const i = (y * m.W + x) * 4; return [m.color[i], m.color[i + 1], m.color[i + 2], m.color[i + 3]] }
