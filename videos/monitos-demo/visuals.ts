// @ts-nocheck
// Ejemplo del estilo (15 s, sin voz). Sirve de plantilla: los tiempos salen de scenes.json con MN.k('escena', 'key').
(() => {
  const { G, k, pr, sen, entre, rebote, mezcla, secuencia, pose, monito, obj, titulo, etiqueta, conPuntos, alfa, ruta, mix } = MN, D = 1080;
  const agua = k('riega', 'agua'), nada = k('riega', 'nada'), raiz = k('raiz'), lee = k('lee'), sienta = k('lee', 'sienta'), flor = k('flor'), sale = k('flor', 'sale'), fiesta = k('flor', 'fiesta');
  // la caminata y la cámara salen juntas: el monito arranca un poco antes y llega un poco después
  const nino = ruta([[0, 1, 170, 400], [lee - .1, lee + 1.55, 400, D + 392], [flor - .1, flor + 1.45, D + 392, 400]]);
  const cam = MN.camara([[raiz - .1, .9, { y: 330, z: 1.12 }], [lee - .75, .7, { y: 0, z: 1 }], [lee, 1.4, { x: D }], [flor, 1.35, { x: 0 }], [sale, .8, { z: 1.1 }]]);
  const fondo = (t) => {
    // lugar 0: la maceta
    obj.maceta(620); obj.raices(620, G + 14, pr(t, k('raiz', 'crece'), 1.7));
    conPuntos(() => obj.planta(620, G - 76, 1, t), .7 * entre(t, .5, sale, .5));
    obj.planta(620, G - 76, pr(t, sale, .9), t);
    titulo('LLEVAS DÍAS REGANDO', 'Y NADA', 540, t, .5, nada, raiz - .45);
    alfa(entre(t, raiz + .9, lee - .75, .3), () => MN.txt('PERO ABAJO SÍ CRECÍA', 540, G + 372, 30, { w: 800, sp: 3 }));
    titulo('A VECES CRECER', 'NO SE VE', 540, t, fiesta - .3, fiesta + .25, 15.1);
    // lugar 1: su mesa
    obj.lampara(D + 540, 850, sen(pr(t, sienta, .3))); obj.ventana(D + 790, 860, 1, pr(t, k('lee', 'luna'), .5));
    obj.silla(D + 392); obj.mesa(D + 560, 230, 118); obj.taza(D + 625, G - 124, t);
    if (t > sienta - .2) etiqueta('SIGUIÓ CON LO SUYO', D + 540, G + 62, t, sienta + .3, flor - .4);
  };
  const actores = (t) => {
    const w = nino.anda(t), vuelve = t > flor - .05 && t < flor + 1.45;
    const quieto = secuencia(t, [[0, pose.parado(t)], [agua - .3, pose.da(t)], [nada, pose.encoge(t), .3], [raiz, pose.triste(t), .5], [lee, pose.parado(t), .3], [sienta, pose.lee(t), .45], [flor - .3, pose.parado(t), .3], [fiesta - .2, pose.festeja(t), .25]]);
    const p = monito(nino.x(t), 330, mezcla(quieto, pose.camina(t), w), { pelo: 1, dir: vuelve ? -1 : 1, cara: 'feliz', caraAl: sen(pr(t, fiesta - .1, .25)) });
    const r = entre(t, agua - .3, nada, .3); alfa(r, () => { obj.regadera(p.manoF[0] + 42, p.manoF[1] + 6, .45 * r); if (t > agua && t < nada - .3) obj.gotas(p.manoF[0] + 122, p.manoF[1] + 24, t, 5, 74); });
    alfa(entre(t, sienta + .25, flor - .15, .25), () => obj.libro(p.manoF[0] + 8, p.manoF[1] + 18, .8, -.12));
  };
  MN.video({ cam, luces: [[540], [D + 540]], fondo, actores });
})();
