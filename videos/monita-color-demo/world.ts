// @ts-nocheck
// Monita a color: piezas del estilo. Cópialo como videos/<tema>/world.ts. Todo se dibuja en lienzo y sale de t (sin azar ni reloj).
// MEDIDAS del cuadro: vertical 1080 x 1920 con el texto arriba (TY 330); horizontal: FW = 1920, FH = 1080, TY = 962 (texto abajo).
const FW = 1080, FH = 1920, TY = 330;
const TAU = Math.PI * 2, INK = '#14121f';
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, p) => a + (b - a) * p;
const pr = (t, a, d) => cl((t - a) / d), io = (p) => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const sale = (p) => 1 - Math.pow(1 - p, 3), ent = (p) => p * p * p, reb = (p) => p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.7 * Math.pow(p - 1, 3) + 1.7 * Math.pow(p - 1, 2);
const golpe = (t, a, d = .4) => t < a || t > a + d ? 0 : Math.exp(-6 * (t - a) / d) * Math.cos((t - a) / d * 16);
const az = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const kf = (t, k) => { if (t <= k[0][0]) return k[0].slice(1); for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const p = io((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[i].slice(1).map((v, j) => mix(k[i - 1][j + 1], v, p)); } return k[k.length - 1].slice(1); };
let g: any = null;   // el lienzo de este cuadro
const con = (x, y, s, r, f) => { g.save(); g.translate(x, y); if (r) g.rotate(r); if (Array.isArray(s)) g.scale(s[0], s[1]); else if (s !== 1) g.scale(s, s); f(); g.restore(); };
const lin = (x0, y0, x1, y1, ...c) => { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); return q; };
const rad = (x, y, r, ...c) => { const q = g.createRadialGradient(x, y, 0, x, y, r); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); return q; };
const pinta = (p, f, lw = 7, s = INK) => { if (f) { g.fillStyle = f; g.fill(p); } if (lw) { g.lineWidth = lw; g.strokeStyle = s; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } };
const cam = new Map(); const D = (d) => { let p = cam.get(d); if (!p) cam.set(d, p = new Path2D(d)); return p; };
const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const el = (x, y, a, b = a, r = 0) => { const p = new Path2D(); p.ellipse(x, y, Math.max(.1, a), Math.max(.1, b), r, 0, TAU); return p; };
const dentro = (p, f) => { g.save(); g.clip(p); f(); g.restore(); };
const caja = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const luz = (x, y, r, c, a = 1) => { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha *= a; caja(x - r, y - r, r * 2, r * 2, rad(x, y, r, c, 'rgba(0,0,0,0)')); g.restore(); };
const txt = (s, x, y, n, c = '#fff', lw = 0, b = INK) => { g.font = `900 ${n}px Montserrat, "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (lw) { g.lineWidth = lw; g.strokeStyle = b; g.strokeText(s, x, y); } g.fillStyle = c; g.fillText(s, x, y); };
// cámara: x, y, zoom, giro; k = profundidad (0 = no se mueve, 1 = plano del personaje, >1 = delante)
let CAM = [960, 540, 1, 0];
const capa = (k, f) => { const [x, y, z, r] = CAM; g.save(); g.translate(FW / 2, FH / 2); g.rotate((r || 0) * Math.min(1, k + .3)); const zz = 1 + (z - 1) * k; g.scale(zz, zz); g.translate(-(960 + (x - 960) * k), -(540 + (y - 540) * k)); f(); g.restore(); };
const tela = (...c) => { g.save(); g.setTransform(ESC, 0, 0, ESC, 0, 0); caja(0, 0, FW, FH, lin(0, 0, 0, FH, ...c)); g.restore(); };
let ESC = 1;
const barre = (n, dx) => { if (Math.abs(dx) < 3) return; const c = g.canvas; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 1; i <= n; i++) { g.globalAlpha = .5 / i + .12; g.drawImage(c, dx * i / n, 0); g.drawImage(c, -dx * i / n, 0); } g.restore(); };
let GRANO: any = null;
function acabado(t, v = .5, tono = '30,8,50') {
  g.save(); g.setTransform(ESC, 0, 0, ESC, 0, 0);
  const q = g.createRadialGradient(FW / 2, FH / 2, 520, FW / 2, FH / 2, 1180); q.addColorStop(0, `rgba(${tono},0)`); q.addColorStop(1, `rgba(${tono},${v})`); g.fillStyle = q; g.fillRect(0, 0, FW, FH);
  if (!GRANO) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const n = az(i) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = n; d.data[i * 4 + 3] = 9; } x.putImageData(d, 0, 0); GRANO = c; }
  const f = Math.floor(t * 12); g.fillStyle = g.createPattern(GRANO, 'repeat'); g.translate(-az(f) * 200, -az(f + 9) * 200); g.fillRect(0, 0, FW + 280, FH + 320); g.restore();
}
const sombra = (x, y, a, b = a * .17, o = .35) => { g.save(); g.globalAlpha = o; g.fillStyle = INK; g.fill(el(x, y, a, b)); g.restore(); };


// ---------- la monita (chongo, contorno grueso) y su amiga de color
function brazo(x0, y0, x1, y1, dob, c = '#fff', w = 30) { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) || 1, p = new Path2D(); p.moveTo(x0, y0); p.quadraticCurveTo(mx - (y1 - y0) / L * dob, my + (x1 - x0) / L * dob, x1, y1); pinta(p, null, w + 14); pinta(p, null, w, c); }
function gente(o) {
  o = { x: 960, y: 800, s: 1, r: 0, q: 0, t: 0, mira: 0, my: 0, ceja: 0, sube: 0, boca: 'plana', mi: [-70, -150], md: [70, -150], pi: [-32, 0], pd: [32, 0], di: 14, dd: -14, piel: '#fff', piel2: '#dfe3f6', pelo: '#1d1a2b', liga: '#ff6b57', ropa: null, pant: null, inc: 0, sudor: 0, ten: null, banda: null, ...o };
  const pp = ((o.t + (o.k || 0)) % 2.7), cerr = pp < .13 ? 1 : 0, C = o.ropa || lin(-60, 0, 70, 0, '#fff', o.piel2), P = o.pant || '#fff', M = o.ropa || '#fff';
  con(o.x, o.y, [o.s * (1 + o.q), o.s * (1 - o.q)], o.r, () => {
    brazo(-24, -160, o.pi[0], o.pi[1] - 16, 6, P, 32); brazo(24, -160, o.pd[0], o.pd[1] - 16, -6, P, 32);
    for (const p of [o.pi, o.pd]) pinta(D('M-24 4 Q-26 -28 4 -28 Q46 -24 46 4Z'), 0, 0), con(p[0], p[1], 1, p[2] || 0, () => { pinta(D('M-22 4 Q-26 -28 4 -28 Q42 -24 42 4Z'), o.ten || (o.ropa ? '#3a2b52' : '#fff'), 7); if (o.ten) { pinta(rr(-27, -3, 74, 12, 6), '#fff', 6); pinta(D('M4 -21 L17 -15 M-3 -13 L10 -8'), null, 5, '#fff'); } });
    con(0, -160, 1, o.inc, () => {
      brazo(-38, -152, o.mi[0], o.mi[1] + 160, o.di, M, 28); pinta(el(o.mi[0], o.mi[1] + 160, 22), o.piel, 7);
      pinta(D('M-46 -160 Q0 -186 46 -160 Q58 -80 56 4 Q0 26 -56 4 Q-58 -80 -46 -160Z'), C, 8); dentro(D('M-46 -160 Q0 -186 46 -160 Q58 -80 56 4 Q0 26 -56 4 Q-58 -80 -46 -160Z'), () => { g.globalAlpha = .16; pinta(D('M18 -190 Q46 -80 6 40 L90 40 L90 -190Z'), '#2b2f6b', 0); pinta(el(0, -168, 70, 22), '#2b2f6b', 0); g.globalAlpha = 1; });
      con(0, -262, 1, -o.inc * .6, () => {
        pinta(el(-8, -112, 40, 36), o.pelo, 8); pinta(D('M-36 -88 Q-6 -74 28 -90'), null, 15, o.liga);
        pinta(el(0, 0, 94, 90), rad(-24, -26, 130, o.piel, o.piel, o.piel2), 9);
        dentro(el(0, 0, 90, 86), () => { g.globalAlpha = .13; pinta(D('M40 -100 Q86 0 20 100 L120 100 L120 -100Z'), '#2b2f6b', 0); g.globalAlpha = 1; }); pinta(D('M-92 -8 Q-92 -92 0 -94 Q92 -92 92 -8 Q66 -52 14 -58 Q-54 -56 -92 -8Z'), o.pelo, 6); pinta(D('M-58 -58 Q-30 -80 4 -80 M-22 -134 Q-10 -142 4 -140'), null, 8, 'rgba(255,255,255,.32)'); if (o.banda) { pinta(D('M-91 -22 Q-60 -62 0 -62 Q60 -62 91 -22 L88 0 Q56 -42 0 -42 Q-56 -42 -88 0Z'), o.banda, 6); }
        const ex = o.mira * 14, ey = o.my * 10; for (const s of [-1, 1]) { con(s * 33 + ex, 2 + ey, 1, 0, () => { if (cerr) pinta(D('M-11 0 Q0 6 11 0'), null, 7); else { pinta(el(0, 0, 14, 19), INK, 0); pinta(el(4, -7, 5.5), '#fff', 0); pinta(el(-4, 7, 3), '#fff', 0); } }); con(s * 34 + ex, -30 + ey - o.sube * 9, 1, s * o.ceja, () => pinta(D('M-17 0 H17'), null, 9)); }
        con(ex, 40 + ey, 1, 0, () => { if (o.boca === 'feliz') { pinta(D('M-30 -8 Q0 -2 30 -8 Q24 28 0 28 Q-24 28 -30 -8Z'), '#7a1530', 7); pinta(D('M-14 20 Q0 8 14 20 Q0 30 -14 20Z'), '#ff7d8c', 0); } else if (o.boca === 'grito') { pinta(el(0, 8, 21, 25), '#5c1026', 7); pinta(el(0, 20, 13, 9), '#ff7d8c', 0); } else pinta(D(o.boca === 'triste' ? 'M-20 10 Q0 -10 20 10' : o.boca === 'sonrisa' ? 'M-24 -2 Q0 20 24 -2' : 'M-16 4 H16'), null, 8); });
        g.globalAlpha = .45; for (const s of [-1, 1]) pinta(el(s * 60 + ex * .5, 28, 14, 9), '#ff9a9a', 0); g.globalAlpha = 1;
        if (o.sudor) for (const [a, b, k] of [[112, -40, 0], [-116, -20, .5]]) { const u = (o.t * 1.3 + k) % 1; g.globalAlpha = 1 - u; pinta(D(`M${a} ${b + u * 60} q16 24 0 32 q-16 -8 0 -32Z`), '#7fd8ff', 5); g.globalAlpha = 1; }
      });
      brazo(38, -152, o.md[0], o.md[1] + 160, o.dd, M, 28); pinta(el(o.md[0], o.md[1] + 160, 22), o.piel, 7);
    });
  });
}
const amiga = (o) => gente({ piel: '#d99a6c', piel2: '#c07d50', pelo: '#5b2a18', liga: '#fff', ropa: '#ffc02e', pant: '#2f6fd6', ...o });
function nota(x, y, s, r, c, w = 'LUNES') { con(x, y, s, r, () => { g.globalAlpha = .3; caja(-92, -78, 196, 180, '#000'); g.globalAlpha = 1; pinta(D('M-98 -88 H98 V62 L66 92 H-98Z'), c, 7); pinta(D('M98 62 H66 V92Z'), 'rgba(0,0,0,.25)', 5); txt(w, 0, 6, 50, '#14121f'); pinta(rr(-34, -108, 68, 30, 4), 'rgba(255,255,255,.75)', 0); }); }
function letrero(t, a, b, ...p) { // p: [palabra, resaltada]
  const k = reb(pr(t, a, .3)) * (1 - pr(t, b - .14, .14)); if (k <= 0) return; g.save(); g.setTransform(ESC, 0, 0, ESC, 0, 0); g.translate(FW / 2, TY); g.scale(.8 + .2 * k, .8 + .2 * k); g.globalAlpha = Math.min(1, k);
  g.font = '900 66px Montserrat, "Arial Black", sans-serif'; const W = p.map((q) => g.measureText(q[0]).width), T = W.reduce((m, n) => m + n, 0) + 20 * (p.length - 1); let x = -T / 2;
  const dos = T > FW * .86;   // si no cabe en un renglón, cada parte va en el suyo
  p.forEach((q, i) => { const cx = dos ? 0 : x + W[i] / 2, cy = dos ? (i - (p.length - 1) / 2) * 112 : 0; if (q[1]) pinta(rr(cx - W[i] / 2 - 16, cy - 46, W[i] + 32, 92, 16), '#ffd21f', 8); txt(q[0], cx, cy + 3, 66, q[1] ? '#14121f' : '#fff', q[1] ? 0 : 16, '#14121f'); x += W[i] + 20; }); g.restore();
}

function globo(x, y, w, h, k, px, py, ...l) { if (k <= 0) return; con(x, y, Math.max(.01, k), 0, () => { g.globalAlpha = .22; pinta(rr(-w / 2 + 8, -h / 2 + 14, w, h, 46), '#000', 0); g.globalAlpha = 1; const c = D(`M${-w / 2 + 46} ${-h / 2} H${w / 2 - 46} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 46} V${h / 2 - 46} Q${w / 2} ${h / 2} ${w / 2 - 46} ${h / 2} H${px + 34} L${px} ${py} L${px - 26} ${h / 2} H${-w / 2 + 46} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 46} V${-h / 2 + 46} Q${-w / 2} ${-h / 2} ${-w / 2 + 46} ${-h / 2}Z`); pinta(c, '#fff', 9); l.forEach((q, i) => txt(q[0], 0, (i - (l.length - 1) / 2) * q[1] * 1.12, q[1], q[2] || '#14121f')); }); }
function pesa(x, y, s, r = 0, c = '#ff5a6a') { con(x, y, s, r, () => { pinta(rr(-60, -11, 120, 22, 8), '#cfd6ea', 8); for (const q of [-1, 1]) { pinta(rr(q * 62 - 17, -44, 34, 88, 10), c, 8); pinta(rr(q * 92 - 12, -30, 24, 60, 8), c, 8); g.globalAlpha = .5; pinta(rr(q * 62 - 10, -36, 8, 50, 4), '#fff', 0); g.globalAlpha = 1; } }); }
function tenisSolos(x, y, s, t) { con(x, y, s, 0, () => { sombra(20, 12, 110); for (const [a, b] of [[-26, -8], [34, 6]]) con(a, b, 1.35, 0, () => { pinta(D('M-24 4 Q-28 -34 -6 -34 Q12 -30 20 -20 Q46 -16 48 4Z'), '#ff5a6a', 6); pinta(rr(-28, -2, 80, 12, 6), '#fff', 5); pinta(D('M4 -24 L16 -16 M-2 -16 L10 -8'), null, 4, '#fff'); }); g.globalAlpha = .9; pinta(D('M-70 -52 L-6 -10 M-70 -52 L-50 10 M-70 -52 L20 -46 M-48 -38 Q-40 -20 -58 -12 M-26 -30 Q-18 0 -54 0'), null, 3.5, '#fff'); con(66, -66 + Math.sin(t * 2.4) * 10, 1, 0, () => { pinta(D('M0 0 V-90'), null, 3, '#fff'); pinta(el(0, 8, 13, 12), '#4a3a70', 5); g.fillStyle = '#fff'; g.fill(el(-4, 6, 3)); g.fill(el(5, 6, 3)); }); g.globalAlpha = 1; }); }

// ---------- lugares y objetos de ejemplo: cámbialos en cada video
const PAP = ['#ffe45c', '#ff9ec0', '#8df0c0', '#8fd3ff', '#ffb65c'];
function parque(t, amanece = 0) {
  tela(amanece ? '#ff8b5c' : '#48c5ff', amanece ? '#ffc36b' : '#a9ecff', amanece ? '#fff0b0' : '#eafff0');
  capa(.1, () => { luz(1500, 230, 460, '#fff1a0', .8); g.fillStyle = '#fffbe0'; g.fill(el(1500, 230, 80)); });
  capa(.25, () => { for (let i = 0; i < 8; i++) { const x = (i * 480 + t * 22) % 3840 - 900, y = 130 + az(i + 40) * 150; g.fillStyle = '#fff'; for (const [a, b, r] of [[0, 0, 50], [60, -22, 66], [126, 0, 48]]) g.fill(el(x + a, y + b, r, r * .7)); } });
  capa(.45, () => { for (let i = -5; i < 12; i++) { g.fillStyle = i % 2 ? '#48b98a' : '#3aa67c'; g.fill(el(i * 330, 900, 330, 300 + az(i + 29) * 110)); } });
  capa(.75, () => { for (let i = -5; i < 13; i++) { const x = i * 290 + 40, w = Math.sin(t * 1.6 + i) * 6; pinta(rr(x - 15, 580, 30, 250, 8), '#8a4f2f', 7); pinta(el(x + w, 520, 98, 112), lin(0, 410, 0, 630, '#8df06b', '#2f9f55'), 8); } });
  capa(1, () => { caja(-1500, 800, 5000, 1400, lin(0, 800, 0, 1150, '#7fd957', '#2f9447')); caja(-1500, 796, 5000, 9, INK); caja(-1500, 870, 5000, 80, '#f3d9a0'); caja(-1500, 866, 5000, 7, INK); caja(-1500, 948, 5000, 7, INK); });
}
function hojas(t) { g.save(); g.setTransform(ESC, 0, 0, ESC, 0, 0); (() => { for (const [x, l] of [[-50, 1], [FW + 50, -1]]) for (let i = 0; i < 6; i++) con(x, FH + 60, .95, l * (.1 + i * .2) + Math.sin(t * 1.3 + i) * .03, () => pinta(D('M0 0 Q-62 -170 0 -330 Q62 -170 0 0Z'), lin(0, -330, 0, 0, '#2fae62', '#0d5c43'), 8)); })(); g.restore(); }
function bloque(x, y, w, h, c1, c2, a, b, n) { pinta(D(`M${x} ${y} l46 -40 h${w} l-46 40Z`), '#fff', 9); pinta(D(`M${x + w} ${y} l46 -40 v${h} l-46 40Z`), c2, 9); pinta(rr(x, y, w, h, 4), lin(0, y, 0, y + h, c1, c2), 9); if (a) txt(a, x + w / 2, y + h / 2 - (b ? n * .55 : 0), n, '#fff', 14); if (b) txt(b, x + w / 2, y + h / 2 + n * .55, n, '#fff', 14); }

// ---------- una escena: escena(color de fondo, función de t en segundos del video). Dibuja un solo cuadro por pantalla: la vista previa no se traba.
// Limpia los trazos guardados para no llenar la memoria.
const limpia = () => { if (cam.size > 4000) cam.clear(); };
const escena = (bg, cuadro) => ({ bg, html: () => `<canvas style="position:absolute;inset:0;width:${FW}px;height:${FH}px"></canvas>`, anim(tl, s, K, $) {
  const c = document.querySelector($('canvas')), x = c.getContext('2d'), a = s.t0, b = s.t1; let ult = -1, espera = false;
  // vista previa: media resolución y un solo dibujo por cuadro de pantalla; captura y video final: completo y al momento
  const FINAL = navigator.webdriver || /Headless/.test(navigator.userAgent), E = FINAL ? 1 : .5; c.width = FW * E; c.height = FH * E;
  const traza = (t) => { g = x; ESC = E; x.setTransform(E, 0, 0, E, 0, 0); x.globalAlpha = 1; limpia(); cuadro(cl(t, a, b - 1e-3)); };
  const reloj = { v: a, get t() { return this.v; }, set t(n) { this.v = n; if (n === ult) return; if (n >= b && ult >= b - .05) return; ult = n; if (espera) return; espera = true; const ya = () => { espera = false; traza(ult); }; FINAL ? queueMicrotask(ya) : requestAnimationFrame(ya); } };
  traza(a); document.fonts.load('900 40px Montserrat').then(() => traza(cl(reloj.v, a, b)));
  tl.fromTo(reloj, { t: a }, { t: b, duration: b - a, ease: 'none', immediateRender: false }, a);
} });
