// @ts-nocheck
// Ejemplo del estilo «monita a color» en vertical, sin voz: las piezas están en world.ts (copia de styles/monita_color/piezas.ts).
function cuarto(t) {
  caja(-900, -900, 3800, 1690, lin(0, -100, 0, 800, '#0d3b52', '#17657a')); g.globalAlpha = .1; for (let i = -10; i < 38; i++) caja(i * 80, -900, 36, 1690, '#9fe8ff'); g.globalAlpha = 1;
  caja(-900, 790, 3800, 1700, lin(0, 790, 0, 1100, '#9a5232', '#5d2b22')); caja(-900, 770, 3800, 24, '#f0c08c'); caja(-900, 790, 3800, 8, INK); for (let i = -4; i < 14; i++) pinta(D(`M${i * 220} 800 L${i * 220 - 560} 2200`), null, 5, 'rgba(40,15,15,.4)');
  pinta(rr(-330, 150, 250, 190, 10), '#ffe9c9', 12, '#c9773d'); pinta(D('M-318 328 L-240 220 L-190 280 L-150 240 L-92 328Z'), '#4fb98d', 5); g.fillStyle = '#ff8b5c'; g.fill(el(-130, 200, 20)); con(-190, 790, 1.3, 0, () => { for (let i = -2; i < 3; i++) con(0, -90, 1, i * .38 + Math.sin(t * 1.4 + i) * .02, () => pinta(D('M0 0 Q-42 -100 0 -210 Q42 -100 0 0Z'), lin(0, -210, 0, 0, '#3fcf86', '#14734f'), 7)); pinta(D('M-58 -100 H58 L42 0 H-42Z'), '#ffb52e', 8); });
  pinta(rr(1990, 330, 330, 462, 10), '#b5653a', 10); for (let f = 0; f < 3; f++) { caja(2010, 352 + f * 146, 290, 122, '#6d3422'); for (let i = 0; i < 6; i++) { const h = 74 + az(i + f * 7) * 34; pinta(rr(2016 + i * 44, 474 + f * 146 - h, 38, h, 4), PAP[(i + f * 2) % 5], 5); } }
  // ventana con luna
  pinta(rr(110, 110, 330, 360, 12), lin(0, 110, 0, 470, '#071a40', '#254a94'), 18, '#e8a76a'); g.fillStyle = '#fff6cf'; g.fill(el(340, 205, 40)); luz(340, 205, 170, '#a9c8ff', .8); for (let i = 0; i < 12; i++) { g.fillStyle = '#fff'; g.globalAlpha = .4 + .5 * Math.sin(t * 3 + i); g.fill(el(135 + az(i) * 280, 130 + az(i + 9) * 230, 3)); } g.globalAlpha = 1; pinta(D('M275 110 V470 M110 290 H440'), null, 12, '#e8a76a');
}
function notas(t) {
  const pega = pr(t, 1.5, .3); CAM = kf(t, [[0, 1100, 500, 1.35, -.015], [.9, 1130, 480, .92, 0], [4, 1130, 480, .88, 0]]);
  capa(1, () => {
    cuarto(t);
    for (let i = 0; i < 15; i++) { const c = i % 5, f = Math.floor(i / 5); if (i === 12) continue; nota(1180 + c * 150 - (f % 2) * 30, 150 + f * 165, .7, (az(i) - .5) * .35 + Math.sin(t * 2 + i) * .015, PAP[(i * 3) % 5]); }
    // lámpara y sillón
    luz(690, 330, 560, '#ffb45c', .6); pinta(D('M690 380 V780 M630 784 H750'), null, 14); pinta(D('M620 380 L650 250 H730 L760 380Z'), lin(0, 250, 0, 380, '#ffd98a', '#ff9a3c'), 8);
    sombra(360, 806, 330); pinta(rr(100, 520, 520, 220, 50), lin(0, 520, 0, 740, '#ff7a5c', '#c93f45'), 9); pinta(rr(60, 600, 110, 190, 40), '#e8564f', 9); pinta(rr(550, 600, 110, 190, 40), '#e8564f', 9); pinta(rr(160, 650, 400, 110, 26), '#ff8e6b', 9);
    pinta(rr(800, 700, 44, 100, 20), '#a06bff', 8); pinta(el(822, 706, 22, 12), '#c9a6ff', 6); tenisSolos(905, 796, .95, t);
    // ella pega otra nota
    const b = Math.sin(t * 3) * 5, hx = mix(150, 175, pega), hy = mix(-240, -395, pega) + golpe(t, 1.8) * 14; sombra(1090, 806, 120);
    nota(mix(1090 + hx, 1480 - 30, 0) + 40, 800 + hy * 1 - 40, .7, -.1 + (1 - pega) * .3, '#ffe45c');
    gente({ x: 1090, y: 800, t, inc: .04 * pega, mira: 1, my: -.6, sube: 1, ceja: .15, boca: t < 1.5 ? 'plana' : 'sonrisa', md: [hx, hy], mi: [-80, -160 + b], q: Math.sin(t * 3) * .006 });
    globo(960, -20, 590, 170, reb(pr(t, .85, .3)), 110, 270, ['¡El lunes empiezo', 50], ['a hacer ejercicio!', 50, '#e0344f']);
  });
  acabado(t, .42, '3,14,34'); letrero(t, 2.3, 4, ['Siempre lo dejas para'], ['el lunes', 1]);
}
function muro(t) {
  const u = t - 4, cae = pr(t, 6.1, .9); CAM = kf(t, [[4, 960, 560, 1.15, .03], [5.8, 960, 560, .9, -.01], [6.2, 960, 560, .95, 0], [7.4, 960, 570, 1, .01]]); const m = golpe(t, 6.1, .5); CAM[1] += m * 40;
  tela('#0d3b52', '#1a7387');
  capa(1, () => { caja(-900, 860, 3800, 1700, lin(0, 860, 0, 1150, '#9a5232', '#5d2b22')); caja(-900, 840, 3800, 24, '#f0c08c'); caja(-900, 862, 3800, 8, INK); for (let i = 0; i < 48; i++) { const n = 4 + i * .035, k = reb(pr(t, n, .2)); if (k <= 0) continue; const j = i * 19 % 48, x = 420 + (j % 6) * 215 + (Math.floor(j / 6) % 2) * 60, y = -760 + Math.floor(j / 6) * 205 + az(i) * 30, d = 6.1 + az(i + 5) * .35, q = Math.max(0, t - d); nota(x + Math.sin(q * 6 + i) * 60 * Math.min(1, q * 3), y + 1500 * q * q, 1.12 * k, (az(i + 2) - .5) * .4 + q * (az(i) - .5) * 5, PAP[(i * 3) % 5]); }
    if (t > 6.1) { const s = 1.12, a = pr(t, 6.15, .35); sombra(960, 880, 140); gente({ x: 960, y: mix(1500, 875, sale(a)), s, t, boca: t < 6.8 ? 'grito' : 'triste', sube: 1, ceja: t > 6.8 ? .35 : -.1, sudor: 1, mi: [-150, -330 + Math.sin(t * 12) * 8], md: [150, -330 + Math.cos(t * 12) * 8], di: -40, dd: 40 }); } });
  acabado(t, .45, '3,14,34'); if (t < 6.1) { const n = Math.min(52, 1 + Math.floor(ent(pr(t, 4.25, 1.55)) * 51)), k = reb(pr(t, 4.1, .25)); g.save(); g.setTransform(ESC, 0, 0, ESC, 0, 0); con(FW / 2, 860, k * (1 + .05 * Math.sin(t * 30) * (n < 52 ? 1 : 0)), -.03, () => { pinta(rr(-430, -170, 860, 340, 40), '#fff', 12); pinta(rr(-430, -170, 860, 96, 40), '#ff5a6a', 12); caja(-424, -120, 848, 40, '#ff5a6a'); txt('SEMANA', 0, -118, 66, '#fff'); txt(String(n), 0, 50, 220, '#14121f'); }); g.restore(); }
  letrero(t, 4.2, 6.1, ['Pasan'], ['las semanas', 1]); letrero(t, 6.2, 7.4, ['y sigues'], ['sin empezar', 1]);
}
function alto(t) {
  CAM = kf(t, [[7.4, 700, 560, 1.35, .015], [8.3, 1080, 500, .96, 0], [9.9, 1080, 500, .98, 0], [11.2, 900, 540, 1.2, -.01]]); const c = (t - 8.3) % .8, sal = t > 8.3 && t < 9.9 ? Math.sin(cl(c / .55) * Math.PI) : 0, ch = golpe(t, 8.58, .3) + golpe(t, 9.38, .3); CAM[0] += ch * 14;
  parque(t); capa(1, () => {
    sombra(1290, 812, 420); bloque(900 + ch * 6, 190, 640, 610, '#ff5a5f', '#a51d3f', '1 HORA', null, 150); pesa(1220 + ch * 6, 640, 1.25, -.06, '#ffd21f');
    const x = kf(t, [[7.4, 480], [8.3, 720]])[0], p = t < 8.3 ? Math.sin(t * 14) : 0, rin = t > 9.9; sombra(x, 806, 120 * (1 - sal * .4));
    gente({ x, y: 800 - sal * 130, t, r: rin ? 0 : sal * .08, q: rin ? .05 : sal ? -.05 : 0, mira: rin ? -.2 : 1, my: rin ? .6 : -1, sube: rin ? 0 : 1, ceja: rin ? .4 : -.2, boca: rin ? 'triste' : sal ? 'grito' : 'plana', sudor: t > 8.8, mi: sal ? [40, -430] : rin ? [-60, -90] : [-75 + p * 30, -160], md: sal ? [120, -440] : rin ? [60, -90] : [75 - p * 30, -160], pi: [-32 + p * 34, -Math.max(0, p) * 20], pd: [32 - p * 34, -Math.max(0, -p) * 20], inc: rin ? .1 : .05 });
  });
  hojas(t); acabado(t, .22, '10,40,60'); letrero(t, 7.55, 9.75, ['Quieres empezar con'], ['una hora diaria', 1]); letrero(t, 9.85, 11.2, ['y te rindes'], ['el primer día', 1]);
}
function chico(t) {
  CAM = kf(t, [[11.2, 900, 520, 1, -.01], [12, 900, 500, .9, 0], [13.2, 880, 480, .92, 0], [13.6, 800, 490, 1.06, .008], [14.8, 830, 480, 1, 0]]);
  const en = sale(pr(t, 11.5, .9)), sx = mix(-520, 620, en), ax = sx - 170, p = en < 1 ? Math.sin(t * 16) : 0, br = pr(t, 13.0, .5), sal = Math.sin(br * Math.PI), arr = br >= 1, gol = golpe(t, 13.5, .4); CAM[1] += gol * 16;
  parque(t); capa(1, () => {
    sombra(1390, 812, 420); bloque(1010, 190, 640, 610, '#ff5a5f', '#a51d3f'); txt('1 HORA', 1375, 440, 122, '#fff', 14); pesa(1375, 640, 1.25, -.06, '#ffd21f');
    sombra(ax, 806, 110); amiga({ x: ax - (arr ? 20 : 0), y: 800, t, k: 1, mira: 1, boca: 'feliz', sube: .6, inc: en < 1 ? .16 : 0, md: arr ? [125, -420 + Math.sin(t * 18) * 14] : [150, -190], mi: arr ? [-125, -420 + Math.cos(t * 18) * 14] : [130, -130], pi: [-32 + p * 40, -Math.max(0, p) * 22], pd: [32 - p * 40, -Math.max(0, -p) * 22] });
    sombra(sx + 170, 812, 230); bloque(sx, 690 + gol * 5, 330, 110, '#22c98b', '#0c7a5a', '10 MINUTOS', null, 46);
    const ex = en < .72 ? 820 : mix(mix(820, 1010, 0), sx + 190, br), ey = mix(800, 672, br) - sal * 150, lado = en > .55 && br === 0 ? pr(t, 12.1, .3) * 110 : 0;
    gente({ ten: '#ff5a6a', banda: '#ffd21f', x: br ? mix(1000, sx + 190, br) : mix(820, 1000, pr(t, 11.75, .35)), y: ey, t, q: arr ? gol * .12 : -sal * .05, mira: br ? .2 : -1, my: br ? 0 : .5, sube: 1, ceja: arr ? 0 : -.1, boca: arr ? 'feliz' : 'sonrisa', mi: arr ? [-110, -430] : [-80, -200 - sal * 180], md: arr ? [110, -430] : [80, -200 - sal * 180] });
    if (arr) for (let i = 0; i < 26; i++) { const w = t - 13.5, a = az(i) * TAU, v = 260 + az(i + 4) * 420; if (w < 1.3) con(sx + 190 + Math.cos(a) * v * w, 420 + Math.sin(a) * v * w + 460 * w * w, 1, w * 8 + i, () => pinta(rr(-11, -7, 22, 14, 3), PAP[i % 5], 0)); }
    globo(ax + 150, 150, 470, 130, reb(pr(t, 11.95, .25)) * (1 - pr(t, 12.95, .12)), -140, 190, ['¡Prueba con este!', 44]);
  });
  hojas(t); acabado(t, .22, '10,40,60'); letrero(t, 11.4, 14.8, ['Mejor empieza con'], ['10 minutos', 1]);
}
function cima(t) {
  const N = 9, a = cl((t - 14.9) / 2.7) * (N - 1), k = Math.floor(a), f = a - k, h = Math.sin(f * Math.PI), fx = (i) => 300 + i * 200, fy = (i) => 700 - i * 118, fin = a >= N - 1, X = mix(fx(k), fx(Math.min(N - 1, k + 1)), io(f)), Y = mix(fy(k), fy(Math.min(N - 1, k + 1)), io(f)) - h * 60, z = fin ? sale(pr(t, 17.6, 1.2)) : 0;
  CAM = [mix(X + 130, 1560, z), mix(Y - 100, 60, z), mix(.98, .66, z), 0]; const cc = CAM; CAM = [960 + (X - 960) * .3, 540, 1, 0]; parque(t, 1); CAM = cc;
  capa(.1, () => { con(1180, 330, 1, t * .12, () => { g.globalAlpha = .28; g.fillStyle = '#fff6c0'; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1500, i / 14 * TAU, (i + .5) / 14 * TAU); g.fill(); } g.globalAlpha = 1; }); });
  capa(1, () => {
    const co = ['#22c98b', '#2bb6e8', '#ffb52e', '#ff7a5c', '#e8519a']; for (let i = N - 1; i >= 0; i--) { const pi = i <= a + .01, dn = pi ? 0 : 8; bloque(fx(i) - 100, fy(i) + dn, i === N - 1 ? 420 : 200, 2600, i === N - 1 ? '#ff5a5f' : pi ? co[i % 4 === 3 ? 4 : i % 4] : '#c9c3d8', i === N - 1 ? '#a51d3f' : pi ? '#3a2b52' : '#8f88a6'); const MIN = ['10', '15', '20', '25', '30', '35', '45', '50']; if (i === N - 1) { txt('1 HORA', fx(i) + 136, fy(i) + dn + 92, 78, '#fff', 13); pesa(fx(i) + 136, fy(i) + dn + 240, 1.25, -.06, '#ffd21f'); } else { txt(MIN[i], fx(i), fy(i) + dn + 56, 74, '#fff', 12); txt('MIN', fx(i), fy(i) + dn + 112, 36, '#fff', 9); } }
    con(fx(N - 1) + 240, fy(N - 1) - 20, 1, 0, () => { pinta(D('M0 0 V-330'), null, 16); pinta(D(`M6 -326 Q90 ${-360 + Math.sin(t * 6) * 16} 180 -310 Q90 ${-280 + Math.sin(t * 6 + 1) * 16} 6 -200Z`), '#ffd21f', 8); });
    gente({ ten: '#ff5a6a', banda: '#ffd21f', x: X + 20, y: Y - 18, t, q: fin ? .02 * Math.sin(t * 12) : -h * .04, inc: fin ? 0 : .1, mira: fin ? 0 : 1, my: fin ? 0 : -.5, sube: .6, boca: 'feliz', mi: fin ? [-115, -430 + Math.sin(t * 12) * 16] : [-80 + h * 60, -210], md: fin ? [115, -430 + Math.cos(t * 12) * 16] : [80 - h * 90, -210 - h * 60], pi: [-32 - h * 26, -h * 10], pd: [32 + h * 34, -h * 34] });
    if (fin) for (let i = 0; i < 60; i++) { const w = (t - 17.6) - az(i) * .5; if (w > 0) con(fx(8) - 700 + az(i + 3) * 1500, fy(8) - 900 + w * (420 + az(i) * 300), 1, w * 6 + i, () => pinta(rr(-14, -9, 28, 18, 3), PAP[i % 5], 0)); }
  });
  acabado(t, .25, '110,30,40'); letrero(t, 14.95, 17.5, ['Cada semana,'], ['un poquito más', 1]); letrero(t, 17.6, 19.6, ['Y un día,'], ['ya puedes', 1]);
}
const OLD = [0, 4, 7.4, 11.2, 14.8, 19.5], NEW = [0, 5.2, 10, 15.4, 20.4, 28];
function cuadro(T) { let i = 0; while (i < 4 && T >= NEW[i + 1]) i++; const t = OLD[i] + (T - NEW[i]) / (NEW[i + 1] - NEW[i]) * (OLD[i + 1] - OLD[i]); [notas, muro, alto, chico, cima][i](Math.min(t, OLD[i + 1] - .001)); for (const c of NEW.slice(1, 5)) barre(4, (T < c ? ent(pr(T, c - .13, .13)) : 1 - sale(pr(T, c, .2))) * (Math.abs(T - c) < .2 ? 300 : 0) * ESC); }
defineVisuals({ notas: escena('#17657a', cuadro), muro: escena('#1a7387', cuadro), alto: escena('#a9ecff', cuadro), chico: escena('#a9ecff', cuadro), cima: escena('#ffc36b', cuadro) });
