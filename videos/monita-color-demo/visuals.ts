// @ts-nocheck
// Ejemplo del estilo «monita a color», sin voz. Sirve en vertical y en horizontal: las medidas están arriba de world.ts (copia de styles/monita_color/piezas.ts).
const V = FH > FW, Z = V ? .92 : .84, CY = V ? 400 : 455;   // cámara lejos: cuerpo entero y lugar completo
const ELLA = { peinado: 'coletas', liga: '#2fd6a0' };
const reloj = (x, y, s, h) => con(x, y, s, 0, () => { pinta(rr(-150, -70, 300, 140, 30), '#1c1838', 11); txt(h, 0, 6, 88, '#ff6b7d'); });
const llaves = (x, y, s, r = 0) => con(x, y, s, r, () => { for (const [a, c] of [[.35, '#ffd21f'], [-.3, '#ffe88a']]) con(0, 18, 1, a, () => { pinta(D('M-9 14 H9 V92 H26 V76 H9 M9 60 H22 V48 H9'), c, 6); pinta(el(0, 8, 22), c, 6); pinta(el(0, 4, 7), '#8a5a10', 0); }); pinta(el(0, 0, 24), null, 9, '#cfd6ea'); pinta(el(0, 0, 29), null, 4); });
const pared = (c1, c2, p1, p2, raya) => { caja(-1500, -1500, 5000, 2300, lin(0, -500, 0, 800, c1, c2)); g.globalAlpha = .12; for (let i = -18; i < 42; i++) caja(i * 84, -1500, 40, 2300, raya); g.globalAlpha = 1; caja(-1500, 790, 5000, 2400, lin(0, 790, 0, 1300, p1, p2)); caja(-1500, 768, 5000, 26, '#fff1d6'); caja(-1500, 790, 5000, 8, INK); };
const planta = (x, t, c = '#ff7a5c') => con(x, 796, 1.25, 0, () => { for (let i = -2; i < 3; i++) con(0, -90, 1, i * .4 + Math.sin(t * 1.5 + i) * .03, () => pinta(D('M0 0 Q-42 -100 0 -220 Q42 -100 0 0Z'), lin(0, -220, 0, 0, '#5fe08a', '#138a5c'), 7)); pinta(D('M-58 -100 H58 L42 0 H-42Z'), c, 8); });
const cojin = (x, y, r, c) => con(x, y, 1, r, () => { pinta(D('M-62 -46 Q0 -34 62 -46 Q50 0 62 46 Q0 34 -62 46 Q-50 0 -62 -46Z'), c, 8); pinta(el(0, 0, 8), 'rgba(0,0,0,.3)', 0); });
// cosas tiradas: caja, libro, pelota y camiseta
function cosa(i, x, y, r) { const c = PAP[(i * 3) % 5]; con(x, y, 1.05, r, () => { const q = i % 4; if (q === 0) { pinta(rr(-66, -50, 132, 100, 8), '#e0a062', 8); caja(-14, -47, 28, 94, '#f6cf98'); } else if (q === 1) { pinta(rr(-72, -24, 144, 48, 8), c, 8); caja(-62, 6, 126, 11, '#fff'); } else if (q === 2) { pinta(el(0, 0, 48), c, 8); pinta(D('M-46 -6 Q0 22 46 -6 M0 -46 Q24 0 0 46'), null, 6); } else pinta(D('M-34 -52 Q0 -34 34 -52 L78 -22 L58 12 L42 2 V58 H-42 V2 L-58 12 L-78 -22Z'), c, 8); }); }
const camina = (t, v = 14) => { const p = Math.sin(t * v); return { pi: [-32 + p * 36, -Math.max(0, p) * 22], pd: [32 - p * 36, -Math.max(0, -p) * 22] }; };

function sala(t) {
  CAM = kf(t, [[0, 1000, CY + 40, Z * 1.22, -.02], [1.1, 960, CY, Z, 0], [5, 990, CY, Z * 1.04, .006]]);
  const b = Math.sin(t * 7), tira = [1.5, 2.5, 3.5];
  capa(1, () => {
    pared('#4b2a8c', '#8a45b8', '#d9783f', '#7a3524', '#ffb3f0');
    pinta(rr(500, 40, 230, 280, 12), lin(0, 40, 0, 320, '#ff9a5c', '#ffd98a'), 16, '#fff1d6'); con(615, 220, 1, 0, () => pinta(D('M-96 86 L-30 -30 L10 40 L46 -10 L96 86Z'), '#4fb98d', 5));
    reloj(1385, 270, 1.05, t < 2.6 ? '7:50' : '8:00'); planta(560, t); planta(-180, t + 1, '#2bb6e8'); planta(2060, t + 2, '#ffd21f');
    luz(1620, 330, 460, '#ffb45c', .55); pinta(D('M1690 360 V784 M1630 788 H1750'), null, 14); pinta(D('M1610 360 L1645 220 H1735 L1770 360Z'), '#ffd98a', 8);
    sombra(1180, 806, 420); pinta(rr(850, 470, 640, 260, 60), lin(0, 470, 0, 730, '#25c7b8', '#0f7f87'), 9); pinta(rr(800, 570, 120, 222, 44), '#1fb0a6', 9); pinta(rr(1420, 570, 120, 222, 44), '#1fb0a6', 9); pinta(rr(910, 640, 520, 122, 28), '#4fe0cf', 9);
    tira.forEach((a, i) => { const w = t - a; if (w < 0) cojin(1010 + i * 160, 610, .1 * (i - 1), PAP[i]); else if (w < 1.4) cojin(1010 + i * 160 - w * (300 + i * 170), 610 - 760 * w + 900 * w * w, -w * 7, PAP[i]); else cojin(420 + i * 90, 770, .3 * i, PAP[i]); });
    const busca = t > 1.2; sombra(900, 808, 120);
    gente({ ...ELLA, x: 900 + (busca ? b * 12 : 0), y: 802, t, inc: busca ? .12 + b * .04 : .02, mira: busca ? 1 : 0, my: busca ? .5 : -.2, sube: 1, ceja: .3, boca: t < 1.2 ? 'grito' : t > 4 ? 'triste' : 'plana', sudor: t > 1, md: busca ? [165 + b * 24, -230 - Math.max(0, b) * 120] : [110, -420], mi: busca ? [-60 - b * 30, -210 + b * 40] : [-110, -420] });
    globo(V ? 900 : 860, -20, 560, 176, reb(pr(t, .35, .3)) * (1 - pr(t, 4.7, .15)), 40, 210, ['¿Dónde dejé', 54], ['mis llaves?', 60, '#e0344f']);
  });
  acabado(t, .4, '20,6,50'); letrero(t, 1.4, 4.8, ['Todos los días'], ['lo mismo', 1]);
}
function monton(t) {
  const u = t - 5, cae = 3.3, k = pr(u, cae, .5), sac = golpe(u, cae + .25, .6);
  CAM = kf(u, [[0, 1000, CY - 20, Z * .96, .02], [1, 960, CY, Z * .98, 0], [3.2, 960, CY, Z * 1.02, -.01], [3.9, 860, CY + 40, Z * 1.16, 0], [5, 860, CY + 40, Z * 1.2, 0]]); CAM[0] += sac * 26;
  capa(1, () => {
    pared('#0e5c7a', '#2ba3a8', '#e8a24a', '#94502a', '#d8fff4'); reloj(700, 60, 1.1, u < 1.4 ? '8:10' : u < 2.6 ? '8:20' : '8:30'); planta(-250, t); planta(2180, t + 1, '#ffd21f');
    sombra(1200, 812, 520); const b = Math.sin(t * 9);
    const X = 700, persona = () => gente({ ...ELLA, x: X, y: 802, t, inc: k ? -.05 : .14 + b * .05, mira: k ? 0 : 1, my: k ? -.6 : .1, sube: 1, ceja: k ? .4 : -.15, boca: k ? 'triste' : 'grito', sudor: 1, md: k ? [118, -330 + b * 8] : [160 + b * 30, -250 - b * 50], mi: k ? [-118, -330 - b * 8] : [100 - b * 50, -190 + b * 50] });
    sombra(X, 808, 120); if (!k) persona();
    let n = 0; for (let f = 0; f < 8; f++) for (let c = 0; c < 9 - f; c++, n++) { const x0 = 1230 + (c - (8 - f) / 2) * 104 + (az(n) - .5) * 30, y0 = 748 - f * 82, va = n % 3 === 0 && f > 1, x = va ? mix(x0, 540 + az(n + 7) * 380, k) : x0, y = va ? mix(y0, 640 + az(n + 3) * 130, k * k) - Math.sin(k * Math.PI) * 120 : y0; if (va && k) continue; cosa(n, x, y, (az(n + 2) - .5) * .7 + b * .008 * f); }
    if (k) { persona(); n = 0; for (let f = 0; f < 8; f++) for (let c = 0; c < 9 - f; c++, n++) if (n % 3 === 0 && f > 1) { const x0 = 1230 + (c - (8 - f) / 2) * 104, y0 = 748 - f * 82; cosa(n, mix(x0, 500 + az(n + 7) * 430, k), mix(y0, 690 + az(n + 3) * 90, k * k) - Math.sin(k * Math.PI) * 140, az(n) * 2 + k * 4); } }
    con(1240, 520, reb(pr(u, .35, .3)), -.05 + sac * .05, () => { pinta(rr(-260, -66, 520, 132, 18), '#ff5a5f', 11); txt('DESORDEN', 0, 5, 82, '#fff', 13); });
    if (!k) for (let i = 0; i < 3; i++) { const w = (u * 1.25 + i / 3) % 1; cosa(i * 3 + 1, 900 - w * 860, 300 - Math.sin(w * Math.PI) * 330 + w * 330, w * 8 + i); }
  });
  acabado(t, .35, '4,30,50'); letrero(t, 5.2, 8.1, ['Buscas'], ['por todos lados', 1]); letrero(t, 8.3, 9.9, ['y se te hace'], ['tarde', 1]);
}
function entrada(t, dia, k) {   // el mismo lugar de noche y de día; k = tablero ya puesto
  if (dia) pared('#ffd35c', '#fff0a8', '#58c48c', '#23805e', '#ffffff'); else pared('#24336e', '#4a63b8', '#8a5a9e', '#462c62', '#a9c8ff');
  pinta(rr(1500, 150, 400, 646, 10), dia ? lin(0, 150, 0, 796, '#5fd0ff', '#eafff0') : '#d9653f', 16, '#fff1d6');
  if (dia) { luz(1700, 400, 620, '#fff3b0', .55); g.fillStyle = '#fffbe0'; g.fill(el(1800, 270, 46)); dentro(rr(1508, 158, 384, 630, 6), () => { g.fillStyle = '#5fcf6b'; g.fill(el(1640, 860, 330, 200)); }); pinta(D('M1900 150 L2070 90 V850 L1900 796Z'), '#ff7a5c', 11); pinta(el(2032, 500, 15), '#ffd21f', 6); }
  else { for (const y of [200, 490]) pinta(rr(1550, y, 300, 240, 10), 'rgba(0,0,0,.12)', 7); pinta(el(1545, 480, 17), '#ffd21f', 7); luz(960, -20, 620, '#ffd98a', .5); }
  planta(-160, t, '#ff7a5c'); planta(1390, t + 1, dia ? '#e8519a' : '#2bb6e8');
  pinta(rr(90, 580, 330, 216, 14), dia ? '#e8519a' : '#e07a3f', 10); pinta(D('M90 690 H420'), null, 7); for (const y of [635, 745]) pinta(el(255, y, 12), '#fff', 6);
  if (k > 0) con(1160, 200, k, 0, tablero);
}
const tablero = () => { pinta(rr(-190, -74, 380, 148, 20), lin(0, -74, 0, 74, '#22c98b', '#0c8f68'), 11); txt('LLAVES', 0, -20, 70, '#fff', 12); for (const q of [-110, 0, 110]) pinta(D(`M${q} 38 v30 q0 18 18 14`), null, 10, '#fff1d6'); };
function amigo(t) {
  const u = t - 10; CAM = kf(u, [[0, 900, CY, Z * 1.05, -.015], [1, 960, CY, Z, 0], [2.7, 960, CY, Z, 0], [3.4, 1040, CY - 10, Z * 1.1, .006], [5, 1040, CY - 10, Z * 1.12, 0]]);
  const en = sale(pr(u, .3, 1)), pon = io(pr(u, 1.9, .5)), cue = io(pr(u, 3, .45)), feliz = u > 3.4, gol = golpe(u, 2.4, .4), X = mix(-420, 630, en); CAM[1] += gol * 14; const and = en < .97;
  capa(1, () => {
    entrada(t, 0, 0); const W = pon ? [mix(X + 60, 1160, pon), mix(250, 200, pon) - Math.sin(pon * Math.PI) * 60] : [X + 60, 250 + (and ? Math.sin(t * 14) * 8 : 0)];
    con(W[0], W[1], 1 + gol * .06, and ? .03 * Math.sin(t * 14) : 0, tablero); const lx = mix(1062, 1172, cue), ly = mix(566, 282, cue) - Math.sin(cue * Math.PI) * 40;
    sombra(X, 808, 120); gente({ peinado: 'corto', piel: '#b9774a', piel2: '#965a34', pelo: '#2a1810', ropa: '#ff7a3c', pant: '#2b4fae', x: X, y: 802, t, k: 1, mira: 1, sube: .7, boca: feliz || and ? 'feliz' : 'sonrisa', inc: and ? .1 : 0, md: pon < 1 && !feliz ? [mix(150, 230, pon), -470] : [92, -190 + Math.sin(t * 5) * 8], mi: pon ? (feliz ? [-110, -440 + Math.sin(t * 14) * 12] : [-84, -170]) : [-30, -480], ...(and ? camina(t) : {}) });
    sombra(960, 808, 120); const y = feliz ? Math.abs(Math.sin((u - 3.4) * 6)) * 40 : 0;
    if (cue < 1) llaves(lx, ly, .95, Math.sin(t * 6) * .1); gente({ ...ELLA, x: 960, y: 802 - y, t, mira: u < 2.6 ? -.8 : .4, my: -.4, sube: 1, ceja: u < 1.5 ? .3 : 0, boca: feliz ? 'feliz' : u < 1.5 ? 'plana' : 'sonrisa', md: feliz ? [120, -430] : cue ? [mix(98, 204, cue), mix(-250, -490, cue)] : [98, -250], mi: feliz ? [-120, -430] : [-84, -180] });
    if (cue >= 1) llaves(1172, 282, .95, Math.sin((u - 3.4) * 7) * .3 * Math.exp(-(u - 3.4) * 1.6));
    globo(V ? 720 : 660, -30, 500, 170, reb(pr(u, 1.25, .25)) * (1 - pr(u, 2.75, .15)), 0, 210, ['¡Dales siempre', 50], ['el mismo lugar!', 52, '#0c8f68']);
    if (feliz) for (let i = 0; i < 24; i++) { const w = u - 3.4, a = az(i) * TAU, v = 200 + az(i + 4) * 380; if (w < 1.2) con(1172 + Math.cos(a) * v * w, 260 + Math.sin(a) * v * w + 420 * w * w, 1, w * 8 + i, () => pinta(rr(-12, -8, 24, 16, 3), PAP[i % 5], 0)); }
  });
  acabado(t, .4, '8,10,44'); letrero(t, 11.2, 14.8, ['Elige'], ['un lugar fijo', 1]);
}
function manana(t) {
  const u = t - 15, a1 = pr(u, .1, 1.1), a2 = pr(u, 1.9, 1.5), X = mix(mix(420, 1030, io(a1)), 1690, io(a2)), and = (a1 > 0 && a1 < 1) || (a2 > 0 && a2 < 1), toma = u > 1.45, fin = u > 3.4;
  CAM = kf(u, [[0, 900, CY, Z * 1.04, .012], [1.2, 1000, CY, Z, 0], [1.9, 1040, CY, Z * 1.03, 0], [3.4, V ? 1500 : 1380, CY, Z * 1.04, 0], [6, V ? 1560 : 1420, CY, Z * 1.1, .005]]);
  capa(1, () => {
    entrada(t, 1, 1); reloj(720, 60, 1.1, '7:50');
    if (fin) { con(1700, 400, 1, t * .15, () => { g.globalAlpha = .3; g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1700, i / 14 * TAU, (i + .5) / 14 * TAU); g.fill(); } g.globalAlpha = 1; }); }
    if (!toma) llaves(1172, 282, .95, Math.sin(t * 2) * .05); const s = fin ? Math.abs(Math.sin((u - 3.4) * 5)) * 44 : 0, m = !toma ? [mix(80, 142, pr(u, 1.1, .3)), mix(-190, -500, pr(u, 1.1, .3))] : fin ? [128, -470] : [120, -330 + Math.sin(t * 14) * 14];
    if (toma) llaves(X + m[0] + 6, 802 - s + m[1] - 8, .95, Math.sin(t * 12) * .35); sombra(X, 808, 120 - s);
    gente({ ...ELLA, x: X, y: 802 - s, t, inc: and ? .1 : 0, mira: fin ? 0 : 1, my: fin ? 0 : -.3, sube: .8, boca: toma ? 'feliz' : 'sonrisa', md: m, mi: fin ? [-122, -430 + Math.sin(t * 12) * 14] : [-80 + (and ? Math.sin(t * 14) * 30 : 0), -190], ...(and ? camina(t) : {}) });
    if (fin) for (let i = 0; i < 46; i++) { const w = u - 3.4 - az(i) * .8; if (w > 0) con(960 + az(i + 3) * 1300, -420 + w * (420 + az(i) * 260), 1, w * 6 + i, () => pinta(rr(-14, -9, 28, 18, 3), PAP[i % 5], 0)); }
  });
  acabado(t, .22, '120,60,10'); letrero(t, 15.3, 18.2, ['Mañana ya sabes'], ['dónde están', 1]); letrero(t, 18.4, 21, ['y sales'], ['a tiempo', 1]);
}
const CORTES = [5, 10, 15];
const cuadro = (t) => { (t < 5 ? sala : t < 10 ? monton : t < 15 ? amigo : manana)(t); for (const c of CORTES) if (Math.abs(t - c) < .2) barre(4, (t < c ? ent(pr(t, c - .13, .13)) : 1 - sale(pr(t, c, .2))) * 300 * ESC); };
defineVisuals({ sala: escena('#8a45b8', cuadro), monton: escena('#2ba3a8', cuadro), amigo: escena('#4a63b8', cuadro), manana: escena('#fff0a8', cuadro) });
