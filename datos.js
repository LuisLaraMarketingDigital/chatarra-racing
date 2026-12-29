// Reglas del juego: coches, piezas, dinero, averías y física. Aquí no se dibuja nada.
const entre = (v, a, b) => Math.min(b, Math.max(a, v)), azar = Math.random, uno = l => l[Math.floor(azar() * l.length)], id = () => Date.now().toString(36) + azar().toString(36).slice(2, 6);
const redondo = (v, p = 10) => Math.round(v / p) * p;
const barajar = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// k: lo caras que son sus piezas · v: lo que vale bien puesto · t: talla (qué piezas comparte) · fama: cuándo empieza a salir
const COCHES = {
  s600: { m: 'SEAT', n: '600 D', a: 1963, cv: 25, kg: 600, mar: 4, rl: 5400, tipo: 'clasico', t: 'S', k: .55, v: 3400, fama: 0, col: ['#c9c2ae', '#7fa3a6', '#b9b08a'] },
  corsa: { m: 'Opel', n: 'Corsa GSi', a: 1988, cv: 100, kg: 820, mar: 5, rl: 6600, tipo: 'compacto', t: 'M', k: .7, v: 4200, fama: 0, col: ['#c23327', '#23262b', '#d8d5cc'] },
  golf: { m: 'Volkswagen', n: 'Golf GTI', a: 1976, cv: 110, kg: 810, mar: 4, rl: 6700, tipo: 'compacto', t: 'M', k: .9, v: 7600, fama: 0, col: ['#3f5f73', '#a83224', '#a9adab'] },
  s124: { m: 'SEAT', n: '124 Sport 1600', a: 1970, cv: 110, kg: 1000, mar: 5, rl: 6600, tipo: 'cupe', t: 'L', k: 1, v: 8200, fama: 6, col: ['#a33a22', '#c98a2b', '#44583f'] },
  p205: { m: 'Peugeot', n: '205 GTI 1.9', a: 1986, cv: 130, kg: 875, mar: 5, rl: 6500, tipo: 'compacto', t: 'M', k: 1, v: 9800, fama: 14, col: ['#8e979b', '#b02b22', '#2b3038'] },
  m3: { m: 'BMW', n: 'M3 E30', a: 1986, cv: 200, kg: 1200, mar: 5, rl: 7250, tipo: 'berlina', t: 'L', k: 2.4, v: 30000, fama: 30, col: ['#b3261e', '#d9d8d2', '#20242a'] }
};
// p: precio nueva (se multiplica por k) · w: cuánto pesa en el valor · min: imprescindible para andar · niv: nivel para repararla · j: minijuego · c: con qué coches vale
const PIEZAS = {
  motor: { n: 'Motor', p: 1400, w: 30, min: 1, niv: 2, j: 'par', c: 'modelo' },
  cambio: { n: 'Cambio', p: 600, w: 12, min: 1, niv: 1, j: 'par', c: 'modelo' },
  ruedas: { n: 'Ruedas', p: 400, w: 8, min: 1, niv: 0, j: 'cruz', c: 'talla' },
  frenos: { n: 'Frenos', p: 220, w: 8, min: 1, niv: 0, j: 'fugas', c: 'talla' },
  direccion: { n: 'Dirección', p: 200, w: 6, min: 1, niv: 1, j: 'par', c: 'talla' },
  electricidad: { n: 'Electricidad', p: 140, w: 6, min: 1, niv: 0, j: 'cables', c: 'todos' },
  refrigeracion: { n: 'Refrigeración', p: 160, w: 6, min: 1, niv: 0, j: 'fugas', c: 'todos' },
  suspension: { n: 'Suspensión', p: 300, w: 8, niv: 1, j: 'cruz', c: 'talla' },
  escape: { n: 'Escape', p: 180, w: 5, niv: 0, j: 'par', c: 'todos' },
  interior: { n: 'Interior', p: 350, w: 11, niv: 0, j: 'cables', c: 'todos' }
};
const LP = Object.keys(PIEZAS), MINIMAS = LP.filter(p => PIEZAS[p].min), NIVELES = [['Aprendiz', 0], ['Oficial', 6], ['Maestro', 28]];
const entrada = i => J.gan.includes(i) ? redondo(RIVALES[i].ins * .4) : RIVALES[i].ins, premio = i => J.gan.includes(i) ? redondo(RIVALES[i].pre * .45) : RIVALES[i].pre; // repetir cuesta y paga menos
const nivelDe = xp => NIVELES.filter(n => xp >= n[1]).length - 1;
const MEJORAS = {
  escape: { n: 'Escape deportivo', d: '+6 % de potencia', p: 380, cv: .06, niv: 0 },
  admision: { n: 'Admisión y carburación', d: '+9 % de potencia', p: 520, cv: .09, niv: 1 },
  gomas: { n: 'Ruedas blandas', d: 'Agarran más al salir y al frenar', p: 340, agarre: .16, niv: 0 },
  peso: { n: 'Aligerar', d: '9 % menos de peso, pero vale menos', p: 260, kg: .09, niv: 0 },
  turbo: { n: 'Turbo', d: '+30 % de potencia. Se calienta más', p: 1500, cv: .3, calor: .5, niv: 2 }
};
const GARAJES = [{ n: 'Cochera', plazas: 2, piezas: 8 }, { n: 'Garaje doble', plazas: 4, piezas: 14, p: 4000, fama: 12 }, { n: 'Taller de barrio', plazas: 7, piezas: 24, p: 15000, fama: 35 }];
const RIVALES = [
  { n: 'Abuelo Paco', c: 's600', cv: 24, kg: 600, hab: .3, ins: 0, pre: 120, fama: 2, col: '#7fa3a6', f: 'Yo con este subí a la sierra con cinco dentro.' },
  { n: 'Chispa', c: 'corsa', cv: 66, kg: 830, hab: .45, ins: 60, pre: 260, fama: 4, col: '#5d6b3a', f: 'El mío falla un poco, pero yo no.' },
  { n: 'Toñi Frenazo', c: 's124', cv: 92, kg: 990, hab: .6, ins: 120, pre: 480, fama: 6, col: '#c98a2b', f: 'Mírame bien la matrícula, que es lo que vas a ver.' },
  { n: 'El Primo', c: 'golf', cv: 112, kg: 810, hab: .7, ins: 220, pre: 850, fama: 9, col: '#23262b', f: 'Me lo ha preparado mi primo. Y mi primo sabe.' },
  { n: 'Doña Kilómetros', c: 'p205', cv: 140, kg: 850, hab: .82, ins: 400, pre: 1500, fama: 12, col: '#8e979b', f: 'Llevo cuarenta años llegando antes que nadie.' },
  { n: 'Sombra', c: 'm3', cv: 225, kg: 1150, hab: .92, ins: 900, pre: 4000, fama: 20, col: '#111316', f: '…' }
];

/* ---------- averías: se aprende mecánica acertando ---------- */
const SINTOMAS = {
  motor: [['Gira de arranque muy ligero y no coge. En el tapón del aceite hay una crema blanca.', 'La crema blanca es agua mezclada con aceite: la junta de culata ya no separa los dos circuitos.'], ['Echa humo azul y se cala enseguida.', 'El humo azul es aceite quemándose: los segmentos del pistón ya no cierran.']],
  cambio: [['El motor suena bien, pero no entra ninguna marcha y rasca.', 'Si rasca al meter marcha, los sincronizadores del cambio están gastados.'], ['En punto muerto zumba, y al pisar el embrague se calla.', 'Si el ruido desaparece al desembragar, viene de los rodamientos del cambio.']],
  electricidad: [['Al girar la llave solo hace «clac, clac» y las luces se apagan.', 'La batería tiene lo justo para el relé, pero no para mover el motor de arranque.'], ['No hace nada de nada. Ni una luz.', 'Sin luces ni ruido no llega corriente: batería muerta o un cable de masa suelto.']],
  refrigeracion: [['Arranca, y en dos minutos la aguja de temperatura se va al rojo.', 'Si se calienta parado, el agua no circula: falla la bomba o el termostato.'], ['Huele a dulce y hay un charco verde debajo.', 'Lo dulce y verde es anticongelante: el radiador o un manguito pierde.']],
  frenos: [['El pedal se hunde hasta el fondo. Así no sale del taller.', 'Un pedal esponjoso o que se hunde es aire o una fuga en el circuito: hay que reparar y purgar.'], ['Al rodar un metro chirría como un tren.', 'Ese chirrido es hierro contra hierro: no queda pastilla.']],
  direccion: [['Mueves el volante media vuelta y las ruedas ni se enteran.', 'Tanta holgura es de la cremallera o de las rótulas de la dirección.'], ['El volante gira duro y suena un golpe seco debajo.', 'Un golpe seco al girar suele ser una rótula de dirección suelta.']],
  ruedas: [['Se mueve cojeando y se va a un lado.', 'Si cojea a baja velocidad, hay una rueda deformada o deshinchada.'], ['Tiembla todo el volante al empezar a rodar.', 'La vibración al rodar viene de una llanta doblada.']],
  suspension: [['En cada bache rebota tres veces.', 'Un amortiguador bueno frena el rebote al primero.']], escape: [['Suena como una avioneta.', 'Mucho ruido y gases dentro: el escape está roto.']], interior: [['El asiento se cae hacia atrás.', 'Es el anclaje del asiento.']]
};
const GUANTERA = [['una multa de 1987 sin pagar', 0], ['un casete de Los Chunguitos', 0], ['un mechero de propaganda y 15 €', 15], ['un mapa de carreteras con Benidorm rodeado', 0], ['una foto de boda. En ella sale este coche', 0], ['un sobre con 60 €', 60], ['las gafas de sol de alguien con mucho estilo', 0], ['un recibo del taller: «no se puede hacer más»', 0]];

/* ---------- coches ---------- */
const ESTADOS = { carcasa: .2, donante: .5, incompleto: .8, parado: 1 };
// Cada pieza: null si falta, o {v: 0 a 100, rota, vista: si ya sabes cómo está}
function nuevoCoche(m, est) {
  const c = { id: id(), m, col: uno(COCHES[m].col), ox: Math.round(35 + azar() * 60), km: redondo(60000 + azar() * 260000, 1000), p: {}, mej: [], anda: false, est };
  const quita = est === 'carcasa' ? barajar(LP).slice(0, 7 + Math.floor(azar() * 2)) : est === 'donante' ? [uno(['motor', 'cambio']), ...barajar(LP).slice(0, 2 + Math.floor(azar() * 2))] : est === 'incompleto' ? [uno(['ruedas', 'electricidad', 'refrigeracion']), ...barajar(LP.filter(p => p !== 'motor' && p !== 'cambio')).slice(0, 1 + Math.floor(azar() * 2))] : [];
  for (const p of LP) c.p[p] = quita.includes(p) || est === 'carcasa' && p === 'motor' ? null : { v: Math.round(25 + azar() * 50), rota: azar() < .22, vista: false };
  if (est === 'parado' && !MINIMAS.some(p => c.p[p].rota)) c.p[uno(MINIMAS)].rota = true; // si no arranca, por algo será
  return c;
}
const vale = p => p && !p.rota, nombre = c => `${COCHES[c.m].m} ${COCHES[c.m].n}`;
const faltan = c => MINIMAS.filter(p => !c.p[p] || c.p[p].rota && c.p[p].vista), ocultas = c => MINIMAS.filter(p => c.p[p]?.rota && !c.p[p].vista);
const cond = c => LP.reduce((s, p) => s + (vale(c.p[p]) ? c.p[p].v / 100 : c.p[p] ? .1 : 0) * PIEZAS[p].w, 0) / 100;
const completo = c => LP.reduce((s, p) => s + (c.p[p] ? PIEZAS[p].w : 0), 0) / 100;
const costeNueva = (c, p) => redondo(PIEZAS[p].p * COCHES[c.m].k), costeUsada = (c, p) => redondo(costeNueva(c, p) * .42), costeReparar = (c, p) => redondo(costeNueva(c, p) * .24);
const costeMejora = (c, m) => redondo(MEJORAS[m].p * (.5 + COCHES[c.m].k * .6)), costePintura = c => redondo(140 * (.5 + COCHES[c.m].k * .6) + c.ox * 1.5);
const precioDesguace = c => redondo(COCHES[c.m].v * (.035 + .115 * completo(c)) * (1.08 - c.ox / 500));
// De origen y como nuevo vale más; un coche preparado, no
const restaurado = c => c.anda && c.ox <= 5 && !c.mej.length && LP.every(p => vale(c.p[p]) && c.p[p].v >= 85);
function valor(c) { const V = COCHES[c.m].v, ox = 1 - c.ox / 100 * .4; if (!c.anda) return redondo(Math.max(precioDesguace(c) * .85, V * (.03 + .1 * cond(c)) * ox)); return redondo((V * (.13 + .7 * cond(c) ** 1.4) * ox + c.mej.reduce((s, m) => s + (m === 'peso' ? -costeMejora(c, m) * .4 : costeMejora(c, m) * .35), 0)) * (restaurado(c) ? 1.25 : 1)); }
const minimoAndar = c => MINIMAS.reduce((s, p) => s + (!c.p[p] ? costeUsada(c, p) : c.p[p].rota && c.p[p].vista ? costeReparar(c, p) : 0), 0);
const cabe = (pz, c) => { const r = PIEZAS[pz.t].c; return r === 'todos' || (r === 'talla' ? COCHES[pz.m].t === COCHES[c.m].t : pz.m === c.m); };
const precioPieza = z => redondo(costeNueva({ m: z.m }, z.t) * (z.rota ? .06 : .1 + z.v / 100 * .25), 5);
// Cinco lotes por camión. Los buenos solo salen con fama
function camion(fama, primero) {
  const pos = Object.keys(COCHES).filter(m => COCHES[m].fama <= fama), l = [];
  if (primero) { const c = nuevoCoche('golf', 'incompleto'); c.col = '#3f5f73'; c.ox = 62; for (const p of LP) c.p[p] = { v: 45 + Math.round(azar() * 20), rota: false, vista: false }; c.p.ruedas = null; c.p.electricidad = null; c.p.refrigeracion.rota = true; l.push(c); }
  while (l.length < 5) { const m = uno(pos), caro = COCHES[m].v > 9000, r = azar(); l.push(nuevoCoche(m, caro ? (r < .5 ? 'carcasa' : r < .85 ? 'donante' : 'incompleto') : r < .15 ? 'carcasa' : r < .4 ? 'donante' : r < .75 ? 'incompleto' : 'parado')); }
  return l;
}
const MIRAR = [['Motor', ['motor', 'refrigeracion'], 74, 44], ['Bajos', ['suspension', 'escape'], 45, 88], ['Frenos', ['frenos', 'ruedas'], 17, 82], ['Interior', ['interior', 'direccion'], 44, 32], ['Cables y cambio', ['electricidad', 'cambio'], 89, 66]];
const comoEsta = z => !z ? 'no tiene' : z.rota ? 'está para tirar' : z.v > 70 ? 'está muy bien' : z.v > 45 ? 'está aprovechable' : 'está muy gastado';

/* ---------- potencia y carrera ---------- */
function ficha(c) {
  const C = COCHES[c.m], g = m => c.mej.includes(m), v = p => vale(c.p[p]) ? c.p[p].v : 0, mas = c.mej.reduce((s, m) => s + (MEJORAS[m].cv || 0), 0);
  return { cv: Math.max(5, Math.round(C.cv * (.55 + .45 * v('motor') / 100) * (c.p.escape && !c.p.escape.rota ? 1 : .96) * (.94 + .06 * v('refrigeracion') / 100) * (1 + mas))), kg: Math.round(C.kg * (g('peso') ? .91 : 1) - (c.p.interior ? 0 : 45)), mar: C.mar, rl: C.rl, mu: .62 + .22 * v('ruedas') / 100 + (g('gomas') ? .16 : 0) + .05 * v('suspension') / 100, fr: .55 + .3 * v('frenos') / 100 + .15 * v('ruedas') / 100 + (g('gomas') ? .12 : 0), caja: .6 - .25 * v('cambio') / 100, calor: 1.15 - .4 * v('refrigeracion') / 100 + (g('turbo') ? .5 : 0) };
}
const curva = r => r <= 0 ? 0 : r > 1 ? .55 : Math.max(.12, Math.sin(Math.min(1, r / .92) * Math.PI / 2) ** 1.35 * (r > .93 ? 1 - (r - .93) * 2.2 : 1)); // r: vueltas entre el máximo
function motorDe(f) {
  const W = f.cv * 735.5 * .82, vmax = Math.cbrt(2 * W / (1.2 * .78)) * 1.02, a = f.mar === 4 ? [.31, .53, .77, 1.04] : [.27, .45, .64, .83, 1.05];
  return { f, W, topes: a.map(x => x * vmax), x: 0, v: 0, g: 0, t: 0, sin: 0, plus: 0, calor: 20, empuje: 0, r: .25, roto: false, corte: 0 };
}
const VERDE = [.86, .955];
// Un paso de la simulación. «nitro»: el jugador está apretando de más
function paso(s, dt, nitro) {
  const { f } = s; s.t += dt; const tope = s.topes[s.g], real = s.v / tope; s.r = Math.max(real, s.g === 0 ? Math.min(.72, .3 + s.t * .5) : .2);
  let P = 0; if (s.sin > 0) s.sin -= dt; else if (real >= 1.0) s.corte += dt; else P = s.W * curva(s.r);
  if (s.plus > 0) { s.plus -= dt; P *= 1.09; } if (nitro && !s.roto) { P *= 1.24; s.calor += dt * 19 * f.calor; } else s.calor += dt * (real > .97 ? 9 : 1.1) * f.calor - (nitro ? 0 : dt * 1.4);
  s.calor = Math.max(20, s.calor); if (s.calor >= 100) s.roto = true; if (s.roto) P *= .3;
  const F = Math.min(P / Math.max(s.v, 2.5), f.mu * f.kg * 9.8 * .62) - .5 * 1.2 * .78 * s.v * s.v - f.kg * .13;
  s.v = Math.max(0, s.v + F / (f.kg + 75) * dt); s.x += s.v * dt; return s;
}
function cambia(s) { if (s.g >= s.f.mar - 1 || s.sin > 0) return null; const r = s.v / s.topes[s.g], q = r >= VERDE[0] && r <= VERDE[1] ? 'perfecto' : r < .7 ? 'pronto' : r < VERDE[0] ? 'casi' : 'tarde'; s.g++; s.sin = s.f.caja * (q === 'perfecto' ? .55 : 1); if (q === 'perfecto') s.plus = .9; return q; }
// Máquina: cuanta más habilidad, más cerca del verde cambia
const rivalCambia = (s, h) => { s.obj ??= .9 + (azar() - .5) * (1 - h) * .55; if (s.v / s.topes[s.g] >= Math.min(.99, s.obj)) { cambia(s); s.obj = null; } };
function simula(f, h = 1, hasta = 402) { const s = motorDe(f); let cien = null; while (s.x < hasta && s.t < 90) { paso(s, .02); rivalCambia(s, h); if (cien === null && s.v >= 27.78) cien = s.t; } return { t: s.t, v: s.v * 3.6, cien }; }
const frenada = f => Math.round(27.78 ** 2 / (2 * 9.8 * f.fr) * 1.02);

/* ---------- partida ---------- */
const VACIA = () => ({ v: 1, din: 3000, fama: 0, xp: 0, gar: 0, coches: [], sel: 0, piezas: [], lotes: null, camiones: 0, gan: [], tot: { ventas: 0, carreras: 0, victorias: 0, arrancados: 0 }, son: true, visto: {} });
let J = VACIA();
const nivel = () => nivelDe(J.xp), garaje = () => GARAJES[J.gar], paga = n => { if (J.din < n) return false; J.din -= n; return true; }, esc2 = t => String(t).replace(/[&<>"']/g, x => '&#' + x.charCodeAt(0) + ';');
function sana(d) { // deja una partida guardada o pegada en un formato seguro
  const b = VACIA(), n = (v, x, m = 0, M = 1e9) => Number.isFinite(+v) ? entre(+v, m, M) : x; if (!d || typeof d !== 'object') return b;
  const pz = z => z && typeof z === 'object' ? { v: Math.round(n(z.v, 50, 0, 100)), rota: !!z.rota, vista: !!z.vista } : null;
  const co = c => c && Object.hasOwn(COCHES, c.m) ? { id: String(c.id).replace(/\W/g, '').slice(0, 16) || id(), m: c.m, col: /^#[0-9a-f]{6}$/i.test(c.col) ? c.col : COCHES[c.m].col[0], ox: Math.round(n(c.ox, 50, 0, 100)), km: n(c.km, 1e5), p: Object.fromEntries(LP.map(p => [p, pz(c.p?.[p])])), mej: [...new Set((Array.isArray(c.mej) ? c.mej : []).filter(m => Object.hasOwn(MEJORAS, m)))], anda: !!c.anda, est: String(c.est || '').slice(0, 12), banco: Array.isArray(c.banco) ? c.banco.slice(0, 2).map(x => ({ cv: n(x?.cv, 0), cien: x?.cien == null ? null : n(x.cien, 0), fr: n(x?.fr, 0) })) : [], pag: n(c.pag, 0), gana: !!c.gana } : null, lc = l => (Array.isArray(l) ? l : []).map(co).filter(Boolean);
  const gar = Math.floor(n(d.gar, 0, 0, GARAJES.length - 1)), coches = lc(d.coches).slice(0, GARAJES[gar].plazas);
  return { ...b, din: Math.round(n(d.din, 0)), fama: Math.round(n(d.fama, 0)), xp: Math.round(n(d.xp, 0)), gar, coches, sel: Math.floor(n(d.sel, 0, 0, Math.max(0, coches.length - 1))), piezas: (Array.isArray(d.piezas) ? d.piezas : []).filter(z => z && Object.hasOwn(PIEZAS, z.t) && Object.hasOwn(COCHES, z.m)).slice(0, 40).map(z => ({ t: z.t, m: z.m, ...pz(z) })), lotes: d.lotes ? lc(d.lotes) : null, camiones: n(d.camiones, 0), gan: (Array.isArray(d.gan) ? d.gan : []).filter(i => RIVALES[i]), tot: Object.fromEntries(Object.keys(b.tot).map(k => [k, n(d.tot?.[k], 0)])), son: d.son !== false, visto: Object.fromEntries(Object.keys(d.visto || {}).slice(0, 20).map(k => [k, 1])) };
}
