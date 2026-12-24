// @ts-nocheck
// =====================================================================
//  Monitos minimalistas black & white: las piezas del estilo (monitos, poses, objetos, textos, cámara).
//  Corre en el navegador (adapter.ts le quita los tipos). Todo se dibuja en un canvas a partir del segundo t:
//  sin relojes ni Math.random, así se ve igual en la vista previa y en el render.
//  Cuadro 1080 x 1920; el piso está en y = MN.G (1270). Cada LUGAR mide 1080 de ancho: el 0 va de x 0 a 1080, el 1 de 1080 a 2160…
//  Cómo se usa: USAGE.md. Ejemplo completo: videos/monitos-demo/.
// =====================================================================
globalThis.MN = (() => {
  const W = 1080, H = 1920, G = 1270, WH = '#fff', GR = '#8f8f8f', BK = '#000', GC = '#cfcfcf';
  const nuevo = (w = W, h = H) => { const k = document.createElement('canvas'); k.width = w; k.height = h; return k; };
  // E: en la vista previa se dibuja a la mitad (es más grande que la pantalla y así no se traba); en capturas y video final, siempre completo
  const E = window.parent !== window && !navigator.webdriver && !/Headless/.test(navigator.userAgent) ? .5 : 1;
  const L = nuevo(W * E, H * E), x = L.getContext('2d'), P = nuevo(W / 3, H / 3), pc = P.getContext('2d'), Q = nuevo(W / 3, H / 3), qc = Q.getContext('2d'), B = nuevo(W / 4, H / 4), bc = B.getContext('2d');
  // ---- tiempo y curvas
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
  const pr = (t, a, d) => d > 0 ? cl((t - a) / d) : +(t >= a), sen = (k) => .5 - .5 * Math.cos(Math.PI * cl(k)), suave = (k) => k * k * k * (k * (6 * k - 15) + 10), sale = (k) => 1 - Math.pow(1 - cl(k), 3);
  const rebote = (k) => { k = cl(k); const c = 1.9; return k <= 0 ? 0 : 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  const entre = (t, a, b, d = .35) => Math.min(sen(pr(t, a, d)), 1 - sen(pr(t, b - d, d)));   // 0 → 1 → 0, suave
  const esc = (id) => SCENES.scenes.find((s) => s.id === id);
  const k = (id, key) => { const s = esc(id); if (!s) throw Error('monitos: no existe la escena ' + id); if (!key) return s.t0; const c = (s.keys || []).find((q) => q.id === key); if (!c) throw Error('monitos: no existe la key ' + id + '.' + key); return c.t; };
  // ---- trazos
  let punt = false;
  const conPuntos = (fn, al = .75) => { const a = punt; punt = true; x.save(); x.globalAlpha *= al; x.setLineDash([9, 13]); fn(); x.restore(); punt = a; };   // lo que falta, no existe o es recuerdo
  const alfa = (al, fn) => { if (al <= 0) return; x.save(); x.globalAlpha *= cl(al); fn(); x.restore(); };
  const en = (a, b, z, fn, r = 0) => { if (z <= 0) return; x.save(); x.translate(a, b); if (r) x.rotate(r); x.scale(z, z); fn(); x.restore(); };
  const ln = (p, w, c = WH) => { x.beginPath(); x.moveTo(...p[0]); for (const q of p.slice(1)) x.lineTo(...q); x.lineWidth = punt ? 4 : w; x.strokeStyle = punt ? GC : c; x.lineCap = x.lineJoin = 'round'; x.stroke(); };
  const pinta = (f, s, w) => { if (f && !punt) { x.fillStyle = f; x.fill(); } if (s || punt) { x.strokeStyle = punt ? GC : s; x.lineWidth = punt ? 4 : w; x.lineJoin = x.lineCap = 'round'; x.stroke(); } };
  const circ = (a, b, r, f, s, w = 5) => { x.beginPath(); x.arc(a, b, Math.max(0, r), 0, Math.PI * 2); pinta(f, s, w); };
  const rr = (a, b, w, h, r, f, s, lw = 5) => { x.beginPath(); x.roundRect(a, b, w, h, r); pinta(f, s, lw); };
  const poli = (p, f, s, w = 5) => { x.beginPath(); x.moveTo(...p[0]); for (const q of p.slice(1)) x.lineTo(...q); x.closePath(); pinta(f, s, w); };
  const curva = (d, f, s, w = 5) => { const q = new Path2D(d); if (f && !punt) { x.fillStyle = f; x.fill(q); } if (s || punt) { x.strokeStyle = punt ? GC : s; x.lineWidth = punt ? 4 : w; x.lineCap = x.lineJoin = 'round'; x.stroke(q); } };
  const crece = (d, kk, w = 5, c = WH) => { if (kk <= 0) return; if (punt) { curva(d, null, c, w); return; } const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('d', d); const l = e.getTotalLength(); x.save(); x.setLineDash([l * cl(kk), l + 9]); x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.stroke(new Path2D(d)); x.restore(); };   // una línea que se va dibujando
  // ---- textos (siempre pocos, en mayúsculas)
  const txt = (s, a, b, z, { w = 800, sp = 0, c = WH, al = 1, align = 'center' } = {}) => { if (al <= 0) return; x.save(); x.globalAlpha *= cl(al); x.font = `${w} ${z}px MN`; x.letterSpacing = sp + 'px'; x.textAlign = align; x.textBaseline = 'middle'; x.fillStyle = c; x.fillText(s, a + sp / 2, b); x.restore(); };
  // renglón chico + palabras grandes. tc: entra el chico, tg: entra el grande (en su palabra), fin: se borran (antes de que se mueva la cámara)
  const titulo = (chico, grande, cx, t, tc, tg, fin, y = 600) => alfa(1 - sen(pr(t, fin, .3)), () => { const a = sale(pr(t, tc, .4)), b = sale(pr(t, tg, .4)); if (chico) txt(chico, cx, y + (1 - a) * 10, 27, { w: 600, sp: 5, c: '#d6d6d6', al: a }); if (grande) txt(grande, cx, y + 52 + (1 - b) * 14, 50, { sp: 1, al: b }); });
  const etiqueta = (s, a, b, t, i, fin) => alfa((1 - sen(pr(t, fin, .3))) * sale(pr(t, i, .35)), () => { x.save(); x.translate(a, b + (1 - sale(pr(t, i, .35))) * 10); x.font = '700 24px MN'; x.letterSpacing = '1px'; const w = x.measureText(s).width + 36; rr(-w / 2, -21, w, 42, 21, WH); txt(s, 0, 1, 24, { w: 700, c: BK, sp: 1 }); x.restore(); });
  const nombre = (s, a, t, i, fin) => alfa(entre(t, i, fin, .3), () => txt(s, a, G + 44, 25, { w: 700, sp: 4, c: '#e6e6e6' }));   // PAPÁ, TÚ… debajo del monito
  // marcador de una lista: puntos arriba; el actual se llena. activo = 0, 1, 2…
  const marcador = (n, activo, t, al = 1) => alfa(al, () => { for (let i = 0; i < n; i++) circ(540 + (i - (n - 1) / 2) * 46, 300, i === activo ? 11 + Math.sin(t * 4) : 8, i <= activo ? WH : BK, i <= activo ? WH : GR, 3); });
  // ---- el monito
  const ik = (a, b, l, bend) => { let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1, m = Math.min(d, l * 1.98), h = Math.sqrt(Math.max(0, l * l - m * m / 4)); b = [a[0] + dx / d * m, a[1] + dy / d * m]; return [a, [(a[0] + b[0]) / 2 - dy / d * h * bend, (a[1] + b[1]) / 2 + dx / d * h * bend], b]; };
  // Poses: medidas en % de la altura; x hacia el frente, y hacia arriba. mezcla(a, b, k) pasa de una pose a otra sin brincos.
  const base = (t) => { const b = Math.sin(t * 2.4) * .35; return { lean: b * .6, hx: 0, hy: 0, hipx: 0, up: 0, armF: [4 + b * .5, 43], armB: [-3, 43], bF: 1, bB: 1, legF: [1.2, 3], legB: [-2.2, 3], sw: b * 2 }; };
  const pose = {
    parado: base,
    camina: (t, vel = 1.55) => { const ph = t * Math.PI * 2 * vel, c = Math.cos(ph), s = Math.sin(ph), pie = (q) => [1.2 + 10.5 * Math.cos(ph + q), 3 + Math.max(0, -Math.sin(ph + q)) * 6]; return { ...base(t), lean: 2.4, up: -.8 - .9 * Math.abs(c), armF: [1 - 9.5 * c, 46 + Math.abs(c) * 2], armB: [1 + 9.5 * c, 46 + Math.abs(c) * 2], legF: pie(0), legB: pie(Math.PI), sw: 5 + s * 2.2 }; },
    corre: (t) => { const p = pose.camina(t, 2.6); return { ...p, lean: 8, armF: [6 + (p.armF[0] - 1) * 1.2, 58], armB: [6 + (p.armB[0] - 1) * 1.2, 58], legF: [p.legF[0] * 1.35, p.legF[1] * 1.7], legB: [p.legB[0] * 1.35, p.legB[1] * 1.7], sw: 10 }; },
    sentado: (t, asiento = 27) => ({ ...base(t), up: asiento - 44, armF: [12, asiento + 5], armB: [10, asiento + 5], legF: [16, 3], legB: [12, 3] }),
    escribe: (t, asiento = 27) => ({ ...pose.sentado(t, asiento), lean: 6, hx: 3, hy: -3, armF: [25 + Math.sin(t * 11) * 1.4, asiento + 15 + Math.sin(t * 17) * .5], armB: [21, asiento + 14] }),
    come: (t, asiento = 27) => { const q = sen(.5 + .5 * Math.sin(t * 3.2)); return { ...pose.sentado(t, asiento), lean: 3, armF: [mix(26, 13, q), mix(asiento + 15, asiento + 42, q)], armB: [20, asiento + 14] }; },
    lee: (t, asiento = 27) => ({ ...pose.sentado(t, asiento), hx: 2, hy: -2, armF: [17, asiento + 20 + Math.sin(t * 2) * .5], armB: [15, asiento + 19] }),
    senala: (t) => ({ ...base(t), lean: 1.5, armF: [33, 75 + Math.sin(t * 3)] }),
    da: (t) => ({ ...base(t), lean: 2, armF: [27, 58 + Math.sin(t * 3) * .6], armB: [24, 56], }),
    carga: (t) => ({ ...base(t), lean: -2, armF: [17, 58], armB: [15, 57] }),
    levanta: (t) => ({ ...base(t), armF: [12, 106], armB: [-8, 106], bF: -1 }),
    festeja: (t) => { const r = Math.sin(t * 13), j = Math.abs(Math.sin(t * 6.5)) * 2.6; return { ...base(t), lean: 1 + r, up: j, armF: [23 + r * 1.6, 98 + j], armB: [-21 + r * 1.6, 98 + j], bB: -1, legF: [3, 3 + j * .9], legB: [-4, 3 + j * .6], sw: r * 4 }; },
    piensa: (t) => ({ ...base(t), hx: 1.5, armF: [11.5, 80], armB: [8, 60] }),
    triste: (t) => ({ ...base(t), lean: 4.5, hx: 3.5, hy: -5, armF: [8, 42], armB: [4, 42], sw: 1 }),
    encoge: (t) => ({ ...base(t), hx: -1.5, armF: [19, 60], armB: [-17, 59], bB: -1 }),
    abraza: (t) => ({ ...base(t), lean: 3.5, hx: 2, armF: [19, 66 + Math.sin(t * 2)], armB: [19, 58] }),
    agachado: (t) => ({ ...base(t), up: -21, lean: 11, hx: 4, armF: [27, 20 + Math.sin(t * 5)], armB: [23, 20], legF: [6, 3], legB: [-7, 3] }),
  };
  const mezcla = (a, b, kk) => { kk = cl(kk); const o = {}; for (const c of Object.keys(a)) { const p = a[c], q = b[c] ?? p; o[c] = Array.isArray(p) ? [mix(p[0], q[0], kk), mix(p[1], q[1], kk)] : mix(p, q, kk); } return o; };
  // poses en el tiempo: [[segundo, pose, duración del cambio]…] → la pose de este instante
  const secuencia = (t, l) => { let p = l[0][1]; for (const [i, q, d = .4] of l.slice(1)) if (t > i) p = mezcla(p, q, sen(pr(t, i, d))); return p; };
  // monito(x, altura, pose, detalles): vestido, cola, chongo, gorra, pelo, mochila, bata, bigote, lentes, cara ('feliz'|'triste'|'sorpresa'), caraAl, dir (1 mira a la derecha, -1 a la izquierda), gris, y (suelo)
  function monito(px, h, q, o = {}) {
    const u = h / 100, f = o.dir || 1, py = o.y ?? G, p = (a, b) => [px + a * u * f, py - b * u], w = 6.3 * u, F = o.gris ? GR : WH, B = o.gris ? '#5c5c5c' : GR;
    const hip = [q.hipx, 44 + q.up], sh = [q.hipx + q.lean, 74 + q.up], hd = [q.hipx + q.lean * 1.35 + q.hx, 89 + q.up + q.hy], c = p(...hd);
    const hueso = (l, g, col) => { if (!punt) ln(l, g + 2.2 * u, BK); ln(l, g, col); };
    const brazo = (m, b, col) => { const i = ik(p(...sh), p(...m), 17.5 * u, b * f); hueso(i, w * .86, col); return i[2]; }, pierna = (m, col) => { const i = ik(p(...hip), p(...m), 20.5 * u, -f); hueso([...i, [i[2][0] + 4 * u * f, i[2][1]]], w, col); };
    if (o.cola) { const a = p(hd[0] - 7, hd[1] + 4), b = p(hd[0] - 17 - q.sw * .4, hd[1] + 3), d = p(hd[0] - 20 - q.sw, hd[1] - 17), s = `M${a}Q${b} ${d}`; curva(s, null, BK, 7.4 * u); curva(s, null, F, 5.2 * u); circ(...p(hd[0] - 9, hd[1] + 4.5), 2.2 * u, BK); }
    if (o.chongo) { circ(...p(hd[0] - 7, hd[1] + 10), 5.2 * u, BK); circ(...p(hd[0] - 7, hd[1] + 10), 4.2 * u, F); }
    const mB = brazo(q.armB, q.bB, B); pierna(q.legB, B);
    if (o.mochila) { const a = p(sh[0] - 9, sh[1] - 11); rr(a[0] - 7 * u, a[1] - 9 * u, 14 * u, 19 * u, 4 * u, BK, F, 1.5 * u); }
    pierna(q.legF, F);
    if (o.vestido || o.bata) { const a = p(sh[0], sh[1] + 2), lg = o.bata ? 20 : 13, sen_ = q.up < -8; if (sen_) { const r = p(hip[0], hip[1]); poli([[a[0] - 2.6 * u, a[1]], [a[0] + 2.6 * u, a[1]], [r[0] + 14 * u * f, r[1] - 2 * u], [r[0] + 14 * u * f, r[1] + 5 * u], [r[0] - 6 * u * f, r[1] + 5 * u]], F, BK, 2 * u); poli([[a[0] - 2.6 * u, a[1]], [a[0] + 2.6 * u, a[1]], [r[0] + 14 * u * f, r[1] - 2 * u], [r[0] + 14 * u * f, r[1] + 5 * u], [r[0] - 6 * u * f, r[1] + 5 * u]], F, F, 1.2 * u); } else { const d = p(hip[0], hip[1] - lg), z = [[a[0] - 2.6 * u, a[1]], [a[0] + 2.6 * u, a[1]], [d[0] + 8.6 * u, d[1]], [d[0] - 8.6 * u, d[1]]]; poli(z, BK, BK, 6 * u); poli(z, F, F, 3.6 * u); } if (o.bata) ln([p(sh[0] + 1.5, sh[1] - 4), p(hip[0] + 1.5, hip[1] - (sen_ ? 0 : lg - 2))], .9 * u, BK); }
    else hueso([p(...hip), p(...sh)], w * 1.35, F);
    circ(...c, 10.9 * u, BK); circ(...c, 9.8 * u, F, punt ? F : null);
    if (o.pelo) { const A = (g) => [c[0] + Math.cos(g) * 9.8 * u * f, c[1] + Math.sin(g) * 9.8 * u]; x.beginPath(); x.moveTo(...A(-.75)); for (let g = -.75; g >= -3.75; g -= .15) x.lineTo(...A(g)); x.quadraticCurveTo(c[0] - 3.5 * u * f, c[1] - 5 * u, ...A(-.75)); x.closePath(); pinta(BK, F, 1.3 * u); }
    if (o.gorra) { x.beginPath(); x.arc(c[0], c[1] - .8 * u, 10 * u, Math.PI, Math.PI * 2); x.closePath(); pinta(BK, F, 1.4 * u); ln([p(hd[0] + 2, hd[1] + 1.2), p(hd[0] + 16, hd[1] + .4)], 3.6 * u, F); ln([p(hd[0] + 3, hd[1] + 1.2), p(hd[0] + 15.6, hd[1] + .5)], 1.5 * u, BK); }
    const cara = o.cara, ca = o.caraAl ?? 1;
    if (cara && ca > 0) alfa(ca, () => { const ojos = [-1.2, 5.6]; for (const e of ojos) { const a = c[0] + e * u * f, b = c[1] - .3 * u; if (cara === 'feliz') { x.beginPath(); x.arc(a, b, 2 * u, Math.PI * 1.1, Math.PI * 1.9); x.strokeStyle = BK; x.lineWidth = 1.4 * u; x.lineCap = 'round'; x.stroke(); } else circ(a, b, (cara === 'sorpresa' ? 1.7 : 1.3) * u, BK); } const a = c[0] + 2.2 * u * f, b = c[1] + 3 * u; x.beginPath(); if (cara === 'feliz') { x.arc(a, b, 3.4 * u, 0, Math.PI); x.closePath(); x.fillStyle = BK; x.fill(); } else if (cara === 'sorpresa') { x.ellipse(a, b + 1.6 * u, 1.7 * u, 2.3 * u, 0, 0, 7); x.fillStyle = BK; x.fill(); } else { x.arc(a, b + 3.4 * u, 2.8 * u, Math.PI * 1.15, Math.PI * 1.85); x.strokeStyle = BK; x.lineWidth = 1.3 * u; x.lineCap = 'round'; x.stroke(); } });
    if (o.lentes) { for (const e of [-1.2, 5.8]) circ(c[0] + e * u * f, c[1] - .2 * u, 2.7 * u, null, BK, 1.1 * u); }
    if (o.bigote) ln([p(hd[0] - .5, hd[1] - 4), p(hd[0] + 5.5, hd[1] - 4)], 1.9 * u, BK);
    const mF = brazo(q.armF, q.bF, F);
    return { cabeza: c, manoF: mF, manoB: mB, u, p };   // manoF / manoB: para ponerle algo en la mano
  }
  // caminatas: [[desde, hasta, x inicial, x final]…]. Solo entra caminando desde t=0 si el primero empieza en 0.
  const ruta = (l) => ({ x: (t) => { let v = l[0][2]; for (const [i, f, a, b] of l) if (t >= i) v = mix(a, b, i ? suave(pr(t, i, f - i)) : Math.sin(pr(t, i, f - i) * Math.PI / 2)); return v; }, anda: (t) => Math.max(...l.map(([i, f]) => f <= i || t < i || t > f + .1 ? 0 : Math.min(i ? sen(pr(t, i, .22)) : 1, 1 - sen(pr(t, f - .2, .3))))) });
  // ---- objetos (blanco y línea; dibujados en su sitio, z = tamaño)
  const obj = {
    mesa: (a, w = 240, h = 100, y = G) => { ln([[a - w / 2 + 16, y - h], [a - w / 2 + 16, y - 4]], 7); ln([[a + w / 2 - 16, y - h], [a + w / 2 - 16, y - 4]], 7); ln([[a - w / 2, y - h], [a + w / 2, y - h]], 10); },
    silla: (a, dir = 1, h = 84, y = G) => { const d = -dir * 30; ln([[a + d, y - h * 2.1], [a + d, y - 4]], 6, GR); ln([[a - d, y - h], [a - d, y - 4]], 6, GR); ln([[a + d, y - h], [a - d, y - h]], 8, GR); },
    lampara: (a, yFoco = 830, luz = 1, y = G) => { ln([[a, yFoco - 900], [a, yFoco - 34]], 4, '#bdbdbd'); if (luz > 0) { const g = x.createLinearGradient(0, yFoco, 0, y); g.addColorStop(0, `rgba(255,255,255,${.34 * luz})`); g.addColorStop(1, 'rgba(255,255,255,.02)'); x.fillStyle = g; x.beginPath(); x.moveTo(a - 48, yFoco); x.lineTo(a + 48, yFoco); x.lineTo(a + 190, y); x.lineTo(a - 190, y); x.fill(); } x.beginPath(); x.arc(a, yFoco, 50, Math.PI, 0); x.closePath(); pinta(WH, null); },
    ventana: (a, b, z = 1, luna = 0) => en(a, b, z, () => { rr(-80, -92, 160, 184, 6, BK, '#bdbdbd', 5); if (luna > 0) alfa(luna, () => { circ(36, -44, 23, WH); circ(46, -52, 20, BK); }); ln([[0, -92], [0, 92]], 4, '#bdbdbd'); ln([[-80, 0], [80, 0]], 4, '#bdbdbd'); }),
    puerta: (a, abre = 0, y = G) => { rr(a - 72, y - 330, 144, 330, 4, BK, '#bdbdbd', 5); const w = mix(144, 40, cl(abre)); poli([[a - 72, y - 330], [a - 72 + w, y - 330 + 26 * abre], [a - 72 + w, y + 10 * abre], [a - 72, y]], BK, WH, 5); circ(a - 72 + w * .84, y - 160, 6, WH); },
    cama: (a, y = G) => { rr(a - 190, y - 82, 380, 46, 14, WH); ln([[a - 195, y - 170], [a - 195, y - 4]], 9); ln([[a + 192, y - 100], [a + 192, y - 4]], 9); rr(a - 178, y - 112, 96, 34, 16, GC); },
    libro: (a, b, z = 1, r = 0) => en(a, b, z, () => { poli([[0, 0], [-44, -12], [-44, -62], [0, -50]], BK, WH, 5); poli([[0, 0], [44, -12], [44, -62], [0, -50]], BK, WH, 5); for (const i of [0, 1]) { ln([[-34, -46 + i * 14], [-10, -39 + i * 14]], 3, GC); ln([[34, -46 + i * 14], [10, -39 + i * 14]], 3, GC); } }, r),
    celular: (a, b, z = 1, r = 0) => en(a, b, z, () => { rr(-15, -28, 30, 56, 7, BK, WH, 4); rr(-9, -20, 18, 36, 2, GC); }, r),
    caja: (a, b, w = 90, h = 74, f = BK) => { rr(a - w / 2, b - h, w, h, 5, f, WH, 5); ln([[a - w / 2, b - h * .68], [a + w / 2, b - h * .68]], 4, WH); },
    taza: (a, b, t = 0, z = 1) => en(a, b, z, () => { curva('M-24 -36 L-19 0 L19 0 L24 -36 Z', WH); circ(28, -21, 10, null, WH, 5); for (const i of [-1, 0, 1]) alfa(.6, () => { const s = Math.sin(t * 2.4 + i) * 6; curva(`M${i * 12} -48 q${6 + s} -14 0 -26 q${-6 - s} -12 0 -24`, null, GC, 3.5); }); }),
    plato: (a, b, t = 0, z = 1) => en(a, b, z, () => { curva('M-44 -20 Q0 24 44 -20 Z', WH); curva('M-34 -21 Q0 -46 34 -21 Z', GC); for (const i of [-1, 0, 1]) alfa(.6, () => { const s = Math.sin(t * 2.4 + i) * 6; curva(`M${i * 14} -48 q${6 + s} -14 0 -26 q${-6 - s} -12 0 -24`, null, GC, 3.5); }); }),
    maceta: (a, y = G, z = 1) => en(a, y, z, () => { curva('M-40 -62 L-29 0 L29 0 L40 -62 Z', BK, WH, 6); rr(-46, -76, 92, 18, 5, WH); }),
    // planta que crece: kk 0 → 1 (tallo, hojas y flor)
    planta: (a, b, kk, t = 0, z = 1) => en(a, b, z, () => { const m = Math.sin(t * 1.7) * 6, h = 190; crece(`M0 0 C-14 -60 ${14 + m} -120 ${m} ${-h}`, pr(kk, 0, .6), 7); for (const [i, q, s] of [[.3, -58, -1], [.42, -100, 1], [.52, -138, -1]]) en(m * .4, q, rebote(pr(kk, i, .22)), () => curva(`M0 0 Q${s * 26} -30 ${s * 56} -20 Q${s * 34} 8 0 0Z`, WH, BK, 3)); en(m, -h, rebote(pr(kk, .7, .3)), () => { for (let i = 0; i < 6; i++) circ(Math.cos(i * 1.047) * 24, Math.sin(i * 1.047) * 24, 17, WH, BK, 3); circ(0, 0, 13, BK, WH, 4); }); }),
    // raíces hacia abajo desde el piso: kk 0 → 1
    raices: (a, b, kk, z = 1) => en(a, b, z, () => { crece('M0 0 C-10 60 14 120 -4 210', pr(kk, 0, .5), 6); for (const [d, i] of [['M-3 46 C-40 70 -70 96 -96 150', .2], ['M5 84 C40 100 76 128 98 186', .32], ['M2 130 C-24 160 -44 190 -48 244', .45], ['M-2 170 C24 190 42 218 46 262', .55], ['M-58 92 C-92 96 -122 110 -146 132', .5], ['M56 112 C92 110 124 122 150 142', .6]]) crece(d, pr(kk, i, .4), 4, GC); }),
    regadera: (a, b, r = 0, z = 1) => en(a, b, z, () => { rr(-34, -30, 62, 56, 8, BK, WH, 5); curva('M28 8 L66 -30', null, WH, 6); ln([[58, -40], [76, -22]], 6); curva('M-34 -18 C-66 -26 -66 22 -34 14', null, WH, 5); }, r),
    gotas: (a, b, t, n = 5, caida = 90) => { for (let i = 0; i < n; i++) { const q = (t * 1.6 + i / n) % 1; alfa(Math.sin(q * Math.PI), () => ln([[a + (i - n / 2) * 7, b + q * caida], [a + (i - n / 2) * 7 + 1, b + q * caida + 9]], 4, WH)); } },
    arbol: (a, y = G, z = 1, t = 0) => en(a, y, z, () => { ln([[0, 0], [0, -170]], 11); const m = Math.sin(t * 1.4) * 3; for (const [i, j, r] of [[-46, -200, 52], [46, -200, 52], [0, -262, 60], [0, -200, 52]]) circ(i + m, j, r, BK, WH, 5); for (const [i, j, r] of [[-46, -200, 49], [46, -200, 49], [0, -262, 57], [0, -200, 50]]) circ(i + m, j, r, BK); }),
    casa: (a, y = G, z = 1) => en(a, y, z, () => { rr(-90, -130, 180, 130, 3, BK, WH, 5); poli([[-112, -128], [0, -222], [112, -128]], BK, WH, 5); rr(-22, -76, 44, 76, 3, BK, WH, 4); for (const s of [-1, 1]) rr(s * 58 - 18, -100, 36, 34, 2, BK, WH, 4); }),
    edificio: (a, w, h, y = G, f = '#0a0a0a') => { rr(a - w / 2, y - h, w, h, 3, f, '#777', 4); for (let i = 26; i < h - 30; i += 46) for (let j = 22; j < w - 22; j += 38) rr(a - w / 2 + j, y - h + i, 15, 21, 2, ((i * 7 + j * 3) % 5) < 2 ? GC : '#2c2c2c'); },
    tienda: (a, letrero, y = G) => { rr(a - 150, y - 330, 300, 330, 3, BK, WH, 5); poli([[a - 168, y - 330], [a - 150, y - 392], [a + 150, y - 392], [a + 168, y - 330]], BK, WH, 5); txt(letrero, a, y - 360, 26, { sp: 4 }); rr(a - 122, y - 296, 244, 206, 2, BK, WH, 4); },
    carro: (a, y = G, t = 0, z = 1) => en(a, y, z, () => { curva('M-125 -26 L-125 -62 Q-122 -74 -104 -76 L-68 -80 L-38 -122 L42 -122 L74 -78 L112 -70 Q126 -66 126 -50 L126 -26 Z', BK, WH, 5); curva('M-50 -80 L-28 -110 L0 -110 L0 -80 Z M12 -80 L12 -110 L36 -110 L58 -80 Z', null, WH, 4); for (const s of [-72, 74]) { circ(s, -24, 24, BK, WH, 5); ln([[s, -24], [s + Math.cos(t * 9) * 16, -24 + Math.sin(t * 9) * 16]], 4); } }),
    sol: (a, b, z = 1, t = 0) => en(a, b, z, () => { circ(0, 0, 50, WH); for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6 + t * .3, r = 72 + Math.sin(t * 3 + i) * 4; ln([[Math.cos(q) * r, Math.sin(q) * r], [Math.cos(q) * (r + 22), Math.sin(q) * (r + 22)]], 5); } }),
    luna: (a, b, z = 1) => en(a, b, z, () => { curva('M18 -52 A54 54 0 1 0 50 28 A44 44 0 1 1 18 -52 Z', WH); }),
    estrella: (a, b, r = 14, t = 0) => en(a, b, r / 14 * (1 + .18 * Math.sin(t * 4 + a)), () => curva('M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14Z', WH)),
    nube: (a, b, z = 1) => en(a, b, z, () => { for (const [i, j, r] of [[-52, 4, 34], [0, -18, 46], [54, 4, 36]]) circ(i, j, r, BK, WH, 5); for (const [i, j, r] of [[-52, 4, 31], [0, -18, 43], [54, 4, 33]]) circ(i, j, r, BK); rr(-50, 6, 104, 29, 10, BK); ln([[-52, 38], [54, 38]], 5); }),
    corazon: (a, b, z = 1) => en(a, b, z, () => curva('M0 26 C-54 -10 -32 -46 0 -20 C32 -46 54 -10 0 26Z', WH)),
    foco: (a, b, on = 1, z = 1) => en(a, b, z, () => { circ(0, -16, 32, on > .5 ? WH : BK, WH, 5); rr(-13, 14, 26, 20, 4, BK, WH, 4); if (on > .5) for (let i = 0; i < 7; i++) { const q = Math.PI + i * Math.PI / 6; ln([[Math.cos(q) * 48, -16 + Math.sin(q) * 48], [Math.cos(q) * 64, -16 + Math.sin(q) * 64]], 5); } }),
    reloj: (a, b, hora, r = 52) => { circ(a, b, r, BK, WH, 6); for (let i = 0; i < 12; i++) { const q = i * Math.PI / 6; circ(a + Math.cos(q) * r * .78, b + Math.sin(q) * r * .78, 2.4, GC); } const m = (v, l, w) => ln([[a, b], [a + Math.sin(v) * l, b - Math.cos(v) * l]], w); m(hora / 12 * Math.PI * 2, r * .46, 6); m(hora * Math.PI * 2, r * .68, 4); },
    moneda: (a, b, r = 24) => { circ(a, b, r, WH); circ(a, b, r * .76, null, BK, 3); txt('$', a, b + 1, r * 1.05, { w: 900, c: BK }); },
    flecha: (a, b, c, d, kk = 1) => { if (kk <= 0) return; const e = mix(a, c, sen(kk)), f = mix(b, d, sen(kk)), q = Math.atan2(d - b, c - a); ln([[a, b], [e, f]], 6); for (const s of [-1, 1]) ln([[e, f], [e - Math.cos(q + s * .55) * 22, f - Math.sin(q + s * .55) * 22]], 6); },
    marcas: (a, b, t, al = 1) => alfa(al, () => { for (const i of [-1, 0, 1]) { const q = Math.sin(t * 16 + i) * 3, A = -.1 + i * .55; ln([[a + Math.cos(A) * (15 + q), b + Math.sin(A) * (15 + q)], [a + Math.cos(A) * (31 + q), b + Math.sin(A) * (31 + q)]], 4); } }),
  };
  // globo de diálogo (blanco) y nube de pensamiento (negra; dentro dibuja fn con el centro en 0,0)
  const dice = (s, a, b, kk) => en(a, b, rebote(kk), () => { x.font = '700 28px MN'; const w = x.measureText(s).width + 44; rr(-w / 2, -32, w, 64, 12, WH); poli([[-14, 30], [16, 30], [-6, 54]], WH); txt(s, 0, 1, 28, { w: 700, c: BK }); });
  const piensaEn = (a, b, kk, t, fn, desde) => { if (kk <= 0) return; if (desde) for (const [i, r] of [[.28, 6], [.5, 9], [.7, 12]]) alfa(pr(kk, i * .5, .2), () => circ(mix(desde[0], a, i), mix(desde[1], b + 60, i), r, BK, WH, 4)); en(a, b + Math.sin(t * 1.6) * 4, rebote(pr(kk, .3, .7)), () => { const l = [[-80, 12, 46], [-38, -30, 52], [28, -34, 56], [82, 6, 48], [34, 40, 46], [-30, 42, 46]]; for (const q of l) circ(...q, BK, WH, 5); for (const [i, j, r] of l) circ(i, j, r - 2.5, BK); circ(0, 4, 62, BK); fn(); }); };
  // burbuja de acercamiento: enseña por dentro algo que está en (hx, hy)
  const acerca = (hx, hy, cx, cy, R, kk, fn) => { const o = rebote(kk); if (o <= 0) return; const a = mix(hx, cx, o), b = mix(hy, cy, o), r = R * o, q = Math.atan2(b - hy, a - hx); if (Math.hypot(a - hx, b - hy) > 60) alfa(.75 * kk, () => { for (const s of [-1, 1]) ln([[hx + Math.cos(q + s * 1.45) * 34, hy + Math.sin(q + s * 1.45) * 34], [a + Math.cos(q + s * 1.62) * r, b + Math.sin(q + s * 1.62) * r]], 2.5, GC); }); circ(a, b, r, BK, WH, 5); en(a, b, o, fn); };
  const cerebro = (a, b, g = 0, z = .8) => en(a, b, z, () => { const l = [[-105, -10, 62], [-70, -72, 62], [0, -98, 66], [72, -72, 62], [108, -8, 60], [62, 38, 56], [-20, 34, 66]]; for (const q of l) circ(...q, BK, WH, 10); for (const [i, j, r] of l) circ(i, j, r, BK); circ(10, -10, 78, BK); for (const s of ['M-120 -20Q-70 -50 -40 -5', 'M-60 -100Q-25 -70 -5 -110', 'M25 -55Q60 -85 90 -45', 'M-15 15Q20 -15 55 20', 'M95 -25Q80 5 115 20']) curva(s, null, GC, 5); en(-84, 84, 1 + g * .13, () => { x.beginPath(); x.ellipse(0, 0, 56, 38, -.15, 0, 7); pinta(g > .5 ? WH : BK, WH, 5); for (const y of [-15, 0, 15]) curva(`M-40 ${y}Q0 ${y + 9} 40 ${y}`, null, g > .5 ? BK : GC, 4); }); });
  const piso = (a, b, al = 1) => alfa(al, () => { x.setLineDash([12, 11]); x.lineWidth = 3; x.strokeStyle = '#9a9a9a'; x.beginPath(); x.moveTo(a, G + 4); x.lineTo(b, G + 4); x.stroke(); });
  // ---- cámara: paradas [segundo en que arranca, duración, { x, y, z }]. x: 1080 = el lugar siguiente · y: + baja, - sube · z: acercamiento
  const camara = (l) => (t) => { let c = { x: 0, y: 0, z: 1 }; for (const [i, d, a] of l) { const q = suave(pr(t, i, d)); c = { x: mix(c.x, a.x ?? c.x, q), y: mix(c.y, a.y ?? c.y, q), z: mix(c.z, a.z ?? c.z, q) }; } return c; };
  const pol = Array.from({ length: 70 }, (_, i) => { const r = (n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return v - Math.floor(v); }; return [r(1) * W, r(2) * H, .7 + r(3) * 1.5, .1 + r(4) * .3, r(5) * 6]; });
  const capa = (fn, c) => { x.setTransform(E, 0, 0, E, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, W, H); x.save(); x.translate(540, 1060); x.scale(c.z, c.z); x.translate(-540 - c.x, -1060 - c.y); fn(); x.restore(); };
  // el resplandor se desenfoca en chico (1/4) y se estira: se ve igual y cuesta mucho menos
  const pega = (o, src, soft) => { bc.clearRect(0, 0, W / 4, H / 4); bc.filter = 'blur(2.75px)'; bc.drawImage(src, 0, 0, W / 4, H / 4); bc.filter = 'none'; o.globalAlpha = .42; o.drawImage(B, 0, 0, W, H); if (soft) o.filter = `blur(${soft * E}px)`; o.globalAlpha = 1; o.drawImage(src, 0, 0, W, H); o.filter = 'none'; };
  function cuadro(o, t, v) {
    const salto = v.cortes.some((q) => Math.abs(t - q) < .03), c = v.cam(t), a = salto ? c : v.cam(t - .02), b = salto ? c : v.cam(t + .02), vx = (b.x - a.x) / .04 * .014, vy = (b.y - a.y) / .04 * .014, vel = Math.hypot(vx, vy);
    o.setTransform(E, 0, 0, E, 0, 0); o.globalAlpha = 1; o.filter = 'none'; o.fillStyle = '#020202'; o.fillRect(0, 0, W, H);
    for (const [lx, ly = 1060, fz = 1] of v.luces) { const X = 540 + (lx - 540 - c.x) * c.z, Y = 1060 + (ly - 1060 - c.y) * c.z; if (X < -700 || X > W + 700) continue; const z = (.17 + .02 * Math.sin(t * 1.6)) * fz, g = o.createRadialGradient(X, Y, 10, X, Y, 520 * c.z); g.addColorStop(0, `rgba(255,255,255,${z})`); g.addColorStop(.5, `rgba(255,255,255,${z * .27})`); g.addColorStop(1, 'rgba(255,255,255,0)'); o.fillStyle = g; o.fillRect(0, 0, W, H); }
    const m = (n, d) => ((n % d) + d) % d; for (const [i, j, r, al, f] of pol) { o.globalAlpha = al * (.7 + .3 * Math.sin(t * 1.3 + f)); o.fillStyle = '#fff'; o.beginPath(); o.arc(m(i - c.x * .18 + t * 4, W), m(j - c.y * .18, H), r, 0, 7); o.fill(); } o.globalAlpha = 1;
    capa(() => { piso(-1200, v.ancho, 1); v.fondo(t); }, c);
    if (vel > 2.5) { pc.clearRect(0, 0, W / 3, H / 3); qc.clearRect(0, 0, W / 3, H / 3); qc.drawImage(L, 0, 0, W / 3, H / 3); for (let i = 0; i < 12; i++) { pc.globalAlpha = 1 / (i + 1); pc.drawImage(Q, (i / 11 - .5) * vx / 3, (i / 11 - .5) * vy / 3); } pega(o, P, 1.5); } else pega(o, L, 0);
    if (v.actores) { capa(() => v.actores(t), c); pega(o, L, 0); }
    const al = Math.min(pr(t, 0, .25), v.funde === false ? 1 : 1 - pr(t, SCENES.duration - .3, .3)); if (al < 1) { o.globalAlpha = 1 - al; o.fillStyle = '#000'; o.fillRect(0, 0, W, H); o.globalAlpha = 1; }
  }
  // cortes suaves: la escena que se va se desenfoca y se apaga en CORTE segundos encima de la nueva; la luz del centro no se pierde
  const CORTE = .28; let Z = null;
  const cuadroConCortes = (o, t, v) => {
    cuadro(o, t, v); const q = v.cortes.find((c) => t >= c && t < c + CORTE); if (q === undefined) return;
    if (!Z) { Z = nuevo(W * E, H * E); Z.visto = null; } if (Z.visto !== q) { cuadro(Z.getContext('2d'), q - 1 / 60, v); Z.visto = q; }
    const p = (t - q) / CORTE; o.save(); o.setTransform(E, 0, 0, E, 0, 0); o.globalAlpha = Math.pow(1 - p, 1.4); o.filter = `blur(${(3 + 17 * p) * E}px)`; o.drawImage(Z, 0, 0, W, H); o.restore();
  };
  // ---- el video completo: un solo dibujo continuo. visuals.ts lo define una vez con
  // MN.video({ cam, luces: [[x, y, fuerza]…], fondo(t), actores(t), cortes: [segundos] })   (fondo se barre con la cámara; actores siempre nítidos)
  let guion = null;
  const video = (v) => { guion = { luces: [[540]], cam: () => ({ x: 0, y: 0, z: 1 }), ancho: 30000, fondo: () => {}, cortes: [], ...v }; };
  function monta() {   // la llama la página: una línea de tiempo que dibuja el cuadro de cada instante
    if (!guion) throw Error('monitos: visuals.ts no llamó a MN.video({ … })');
    const lienzo = document.getElementById('monitos'); if (E < 1) { lienzo.width = W * E; lienzo.height = H * E; }
    const o = lienzo.getContext('2d');
    // al abrir, el estudio recorre el video miles de veces: no se dibuja cada pasada.
    // Vista previa: el último instante pedido, una vez por cuadro de pantalla. Capturas y video final: el primero al momento y, si piden más en la misma tarea, el último al terminarla (siempre antes de la foto).
    let espera = false, falta = false; const dibuja = () => cuadroConCortes(o, reloj.v, guion);
    const pide = () => { if (espera) { falta = true; return; } espera = true; if (E < 1) { requestAnimationFrame(() => { espera = false; dibuja(); }); return; } dibuja(); queueMicrotask(() => { espera = false; if (falta) { falta = false; dibuja(); } }); };
    const reloj = { v: 0, get t() { return this.v; }, set t(n) { this.v = n; pide(); } };
    cuadro(o, 0, guion); document.fonts.load('800 40px MN').then(() => { if (Z) Z.visto = null; cuadroConCortes(o, reloj.v, guion); });
    const tl = gsap.timeline({ paused: true }); tl.fromTo(reloj, { t: 0 }, { t: SCENES.duration, duration: SCENES.duration, ease: 'none' }, 0); return tl;
  }
  return { W, H, G, WH, GR, BK, GC, x, k, esc, cl, mix, pr, sen, suave, sale, rebote, entre, alfa, en, conPuntos, ln, circ, rr, poli, curva, crece, txt, titulo, etiqueta, nombre, marcador, pose, mezcla, secuencia, monito, ruta, obj, dice, piensaEn, acerca, cerebro, piso, camara, video, monta };
})();
