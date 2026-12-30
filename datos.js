// Reglas del juego: coches, piezas, dinero, averías y física. Aquí no se dibuja nada.
const entre = (v, a, b) => Math.min(b, Math.max(a, v)), azar = Math.random, uno = l => l[Math.floor(azar() * l.length)], id = () => Date.now().toString(36) + azar().toString(36).slice(2, 6);
const redondo = (v, p = 10) => Math.round(v / p) * p;
const barajar = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// v: lo que vale bien puesto · t: talla (qué piezas comparte) · fama: cuándo empieza a salir · x4: tracción total. Potencia y peso, los de fábrica
const COCHES = {
  s600: { m: 'SEAT', n: '600 D', a: 1963, cv: 25, kg: 600, mar: 4, rl: 5400, t: 'S', k: 0.53, v: 3400, fama: 0, col: ['#c9c2ae', '#7fa3a6', '#b9b08a'] },
  corsa: { m: 'Opel', n: 'Corsa GSi', a: 1988, cv: 100, kg: 820, mar: 5, rl: 6600, t: 'S', k: 0.62, v: 4200, fama: 0, col: ['#c23327', '#23262b', '#d8d5cc'] },
  golf: { m: 'Volkswagen', n: 'Golf GTI', a: 1976, cv: 110, kg: 810, mar: 4, rl: 6700, t: 'M', k: 0.95, v: 7600, fama: 0, col: ['#3f5f73', '#a83224', '#a9adab'] },
  saxo: { m: 'Citroën', n: 'Saxo VTS', a: 1997, cv: 120, kg: 935, mar: 5, rl: 7000, t: 'S', k: 0.69, v: 4900, fama: 4, col: ['#b02b22', '#9ba3a7', '#2f5f93'] },
  s124: { m: 'SEAT', n: '124 Sport 1600', a: 1970, cv: 110, kg: 1000, mar: 5, rl: 6600, t: 'M', k: 1.0, v: 8200, fama: 6, col: ['#a33a22', '#c98a2b', '#44583f'] },
  r5: { m: 'Renault', n: '5 Copa Turbo', a: 1982, cv: 110, kg: 870, mar: 5, rl: 6300, t: 'S', k: 0.91, v: 7200, fama: 10, col: ['#2f5f93', '#20242a', '#b02b22'] },
  mx5: { m: 'Mazda', n: 'MX-5', a: 1990, cv: 115, kg: 955, mar: 5, rl: 7000, t: 'M', k: 0.96, v: 7800, fama: 14, col: ['#b3261e', '#2f5f93', '#d9d8d2'] },
  p205: { m: 'Peugeot', n: '205 GTI 1.9', a: 1986, cv: 130, kg: 875, mar: 5, rl: 6500, t: 'S', k: 1.14, v: 9800, fama: 18, col: ['#8e979b', '#b02b22', '#2b3038'] },
  clio: { m: 'Renault', n: 'Clio Williams', a: 1993, cv: 147, kg: 990, mar: 5, rl: 6700, t: 'S', k: 1.19, v: 10500, fama: 24, col: ['#1f3f86', '#27488f'] },
  leon: { m: 'SEAT', n: 'León Cupra R', a: 2002, cv: 210, kg: 1366, mar: 6, rl: 6700, t: 'M', k: 0.96, v: 7800, fama: 28, col: ['#c9a51f', '#20242a', '#b02b22'] },
  m3: { m: 'BMW', n: 'M3 E30', a: 1986, cv: 200, kg: 1200, mar: 5, rl: 7250, t: 'L', k: 2.54, v: 30000, fama: 30, col: ['#b3261e', '#d9d8d2', '#20242a'] },
  civic: { m: 'Honda', n: 'Civic Type R', a: 2001, cv: 200, kg: 1210, mar: 6, rl: 8200, t: 'M', k: 1.07, v: 9000, fama: 36, col: ['#d9d8d2', '#b02b22', '#20242a'] },
  v850: { m: 'Volvo', n: '850 T-5R', a: 1995, cv: 240, kg: 1450, mar: 5, rl: 6400, t: 'L', k: 1.14, v: 9800, fama: 42, col: ['#d8b52a', '#20242a', '#2c4a36'] },
  vento: { m: 'Volkswagen', n: 'Vento VR6', a: 1995, cv: 174, kg: 1265, mar: 5, rl: 6500, t: 'M', k: 1.02, v: 8600, fama: 30, col: ['#7a1f24', '#2f5a3c', '#20242a', '#9ba3a7'] },
  a3: { m: 'Audi', n: 'A3 S line 2.0 TFSI', a: 2005, cv: 200, kg: 1410, mar: 6, rl: 6700, t: 'M', k: 1.15, v: 10200, fama: 40, col: ['#20242a', '#9ba3a7', '#b02b22', '#d9d8d2'] },
  m190: { m: 'Mercedes', n: '190 E 2.3-16', a: 1984, cv: 185, kg: 1230, mar: 5, rl: 7000, t: 'L', k: 1.83, v: 19000, fama: 50, col: ['#2b2f35', '#8b9094'] },
  sti: { m: 'Subaru', n: 'Impreza WRX STI', a: 2001, cv: 265, kg: 1470, mar: 6, rl: 7600, t: 'M', k: 1.65, v: 16500, fama: 60, col: ['#1f3f86', '#9ba3a7', '#d9d8d2'], x4: 1 },
  i30n: { m: 'Hyundai', n: 'i30 N', a: 2018, cv: 275, kg: 1429, mar: 6, rl: 6700, t: 'M', k: 1.8, v: 18500, fama: 68, col: ['#7fb0c4', '#d9d8d2', '#20242a'] },
  m5: { m: 'BMW', n: 'M5 E39', a: 1999, cv: 400, kg: 1720, mar: 6, rl: 7000, t: 'XL', k: 2.23, v: 25000, fama: 78, col: ['#5c6770', '#20242a', '#7b2a2a'] },
  quattro: { m: 'Audi', n: 'quattro', a: 1980, cv: 200, kg: 1300, mar: 5, rl: 6500, t: 'L', k: 2.61, v: 31000, fama: 88, col: ['#d9d8d2', '#a83224', '#5c6770'], x4: 1 },
  rs4: { m: 'Audi', n: 'RS 4 B5', a: 2000, cv: 380, kg: 1620, mar: 6, rl: 7000, t: 'XL', k: 2.42, v: 28000, fama: 98, col: ['#2f4f86', '#9ba3a7', '#c9a51f'], x4: 1 },
  a45: { m: 'Mercedes-AMG', n: 'A 45', a: 2013, cv: 360, kg: 1555, mar: 7, rl: 6700, t: 'L', k: 2.23, v: 25000, fama: 108, col: ['#8b9094', '#d9d8d2', '#20242a'], x4: 1 },
  focus: { m: 'Ford', n: 'Focus RS', a: 2016, cv: 350, kg: 1524, mar: 6, rl: 6800, t: 'L', k: 2.36, v: 27000, fama: 118, col: ['#1f6fc0', '#5c6770', '#d9d8d2'], x4: 1 },
  evo: { m: 'Mitsubishi', n: 'Lancer Evo VI', a: 1999, cv: 280, kg: 1360, mar: 5, rl: 7500, t: 'M', k: 2.42, v: 28000, fama: 130, col: ['#b02b22', '#d9d8d2', '#9ba3a7'], x4: 1 },
  delta: { m: 'Lancia', n: 'Delta Integrale Evoluzione', a: 1991, cv: 210, kg: 1300, mar: 5, rl: 6500, t: 'M', k: 2.9, v: 36000, fama: 140, col: ['#a8231c', '#d9d8d2', '#27488f'], x4: 1 },
  escort: { m: 'Ford', n: 'Escort RS Cosworth', a: 1992, cv: 220, kg: 1275, mar: 5, rl: 6500, t: 'M', k: 2.73, v: 33000, fama: 150, col: ['#d9d8d2', '#27488f', '#20242a'], x4: 1 },
  yaris: { m: 'Toyota', n: 'GR Yaris', a: 2020, cv: 261, kg: 1280, mar: 6, rl: 7200, t: 'M', k: 2.78, v: 34000, fama: 162, col: ['#d9d8d2', '#b02b22', '#20242a'], x4: 1 },
  m2: { m: 'BMW', n: 'M2', a: 2016, cv: 370, kg: 1495, mar: 6, rl: 7000, t: 'XL', k: 2.96, v: 37000, fama: 174, col: ['#2f6fb0', '#20242a', '#d9d8d2'] },
  rs3: { m: 'Audi', n: 'RS 3', a: 2017, cv: 400, kg: 1510, mar: 7, rl: 7000, t: 'L', k: 3.02, v: 38000, fama: 186, col: ['#5c6770', '#b02b22', '#3f7a45'], x4: 1 },
  megane: { m: 'Renault', n: 'Mégane RS Trophy-R', a: 2019, cv: 300, kg: 1306, mar: 6, rl: 7000, t: 'L', k: 3.24, v: 42000, fama: 198, col: ['#d9d8d2', '#d39a1e', '#20242a'] },
  supra: { m: 'Toyota', n: 'Supra Turbo', a: 1993, cv: 330, kg: 1615, mar: 6, rl: 6800, t: 'XL', k: 3.68, v: 50000, fama: 210, col: ['#b3261e', '#d9d8d2', '#20242a'] },
  ibiza: { m: 'SEAT', n: 'Ibiza 1.5 GLX', a: 1984, cv: 85, kg: 928, mar: 5, rl: 6200, t: 'S', k: 0.58, v: 3800, fama: 0, col: ['#b02b22', '#d8d5cc', '#2f5f93', '#9ba3a7'] },
  fiesta: { m: 'Ford', n: 'Fiesta XR2', a: 1984, cv: 96, kg: 840, mar: 5, rl: 6500, t: 'S', k: 0.73, v: 5300, fama: 5, col: ['#23262b', '#b3261e', '#d9d8d2'] },
  unot: { m: 'Fiat', n: 'Uno Turbo', a: 1985, cv: 105, kg: 845, mar: 5, rl: 6300, t: 'S', k: 0.78, v: 5800, fama: 8, col: ['#b3261e', '#d9d8d2', '#20242a'] },
  corrado: { m: 'Volkswagen', n: 'Corrado G60', a: 1988, cv: 160, kg: 1115, mar: 5, rl: 6300, t: 'M', k: 1.08, v: 9200, fama: 26, col: ['#27488f', '#5e1220', '#20242a', '#2f5a3c'] },
  crx: { m: 'Honda', n: 'CRX 1.6 VTEC', a: 1989, cv: 150, kg: 1005, mar: 5, rl: 8100, t: 'S', k: 1.12, v: 9700, fama: 32, col: ['#d8d5cc', '#b3261e', '#20242a'] },
  calibra: { m: 'Opel', n: 'Calibra Turbo 4x4', a: 1992, cv: 204, kg: 1400, mar: 6, rl: 6500, t: 'L', k: 1.24, v: 11200, fama: 46, col: ['#9ba3a7', '#20242a', '#5e1220'], x4: 1 },
  e46: { m: 'BMW', n: 'M3 E46', a: 2000, cv: 343, kg: 1570, mar: 6, rl: 8000, t: 'L', k: 2.48, v: 29000, fama: 80, col: ['#2f5f93', '#9ba3a7', '#20242a', '#b3261e'] },
  s2000: { m: 'Honda', n: 'S2000', a: 1999, cv: 240, kg: 1260, mar: 6, rl: 9000, t: 'M', k: 2.17, v: 24500, fama: 84, col: ['#c9a51f', '#d9d8d2', '#b3261e', '#20242a'] },
  rx7: { m: 'Mazda', n: 'RX-7', a: 1992, cv: 239, kg: 1310, mar: 5, rl: 8000, t: 'M', k: 2.61, v: 31000, fama: 100, col: ['#b3261e', '#20242a', '#9ba3a7'] },
  sierra: { m: 'Ford', n: 'Sierra RS Cosworth', a: 1986, cv: 204, kg: 1206, mar: 5, rl: 6800, t: 'L', k: 2.73, v: 33000, fama: 120, col: ['#d9d8d2', '#20242a', '#27488f'] },
  fk8: { m: 'Honda', n: 'Civic Type R FK8', a: 2017, cv: 320, kg: 1380, mar: 6, rl: 7000, t: 'L', k: 2.98, v: 37500, fama: 180, col: ['#d9d8d2', '#b02b22', '#27488f', '#20242a'] },
  r35: { m: 'Nissan', n: 'GT-R R35', a: 2007, cv: 485, kg: 1740, mar: 6, rl: 7000, t: 'XL', k: 4.5, v: 67000, fama: 240, col: ['#8b9094', '#20242a', '#b02b22', '#d9d8d2'], x4: 1 },
  gtr: { m: 'Nissan', n: 'Skyline GT-R R34', a: 1999, cv: 280, kg: 1560, mar: 6, rl: 8000, t: 'XL', k: 4.44, v: 65000, fama: 230, col: ['#27488f', '#9ba3a7', '#d9d8d2'], x4: 1 }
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
const GARAJES = [{ n: 'Cochera', plazas: 2, piezas: 8 }, { n: 'Garaje doble', plazas: 4, piezas: 14, p: 4000, fama: 10 }, { n: 'Taller de barrio', plazas: 7, piezas: 24, p: 15000, fama: 45 }, { n: 'Taller grande', plazas: 12, piezas: 40, p: 45000, fama: 140 }, { n: 'Nave', plazas: 30, piezas: 70, p: 120000, fama: 280 }];
const RIVALES = [
  { n: 'Abuelo Paco', c: 's600', cv: 24, kg: 600, hab: .3, ins: 0, pre: 120, fama: 2, col: '#7fa3a6', f: 'Yo con este subí a la sierra con cinco dentro.' },
  { n: 'Chispa', c: 'corsa', cv: 66, kg: 830, hab: .45, ins: 60, pre: 260, fama: 4, col: '#5d6b3a', f: 'El mío falla un poco, pero yo no.' },
  { n: 'Toñi Frenazo', c: 's124', cv: 92, kg: 990, hab: .6, ins: 120, pre: 480, fama: 6, col: '#c98a2b', f: 'Mírame bien la matrícula, que es lo que vas a ver.' },
  { n: 'El Primo', c: 'golf', cv: 112, kg: 810, hab: .7, ins: 220, pre: 850, fama: 9, col: '#23262b', f: 'Me lo ha preparado mi primo. Y mi primo sabe.' },
  { n: 'Doña Kilómetros', c: 'p205', cv: 140, kg: 850, hab: .82, ins: 400, pre: 1500, fama: 12, col: '#8e979b', f: 'Llevo cuarenta años llegando antes que nadie.' },
  { n: 'Sombra', c: 'm3', cv: 225, kg: 1150, hab: .92, ins: 900, pre: 4000, fama: 20, col: '#111316', f: '…' },
{ n: 'La Notaria', c: 'v850', cv: 330, kg: 1380, hab: .9, ins: 1200, pre: 5000, fama: 22, col: '#2c4a36', f: 'Doy fe de que has llegado segundo.' },
  { n: 'El Suegro', c: 'm5', cv: 470, kg: 1600, hab: .92, ins: 1500, pre: 6200, fama: 24, col: '#20242a', f: 'A ver qué coche le traes a mi hija.' },
  { n: 'Keiko', c: 'supra', cv: 760, kg: 1450, hab: .95, ins: 1800, pre: 7500, fama: 26, col: '#d9d8d2', f: 'Seis cilindros. Es todo lo que voy a decir.' },
  { n: 'Rosa Turbina', c: 'sti', cv: 340, kg: 1380, hab: .9, ins: 2200, pre: 9000, fama: 28, col: '#b0447a', f: 'Si no silba, no corre.' },
  { n: 'Nieves Rally', c: 'delta', cv: 370, kg: 1200, hab: .93, ins: 2600, pre: 11000, fama: 30, col: '#d9d8d2', f: 'En asfalto me aburro.' },
  { n: 'Don Cupo', c: 'rs4', cv: 520, kg: 1500, hab: .93, ins: 3200, pre: 13500, fama: 32, col: '#c9a51f', f: 'Llevo al perro, la compra y a ti detrás.' },
  { n: 'Carbonilla', c: 'a45', cv: 510, kg: 1420, hab: .94, ins: 4000, pre: 18000, fama: 36, col: '#20242a', f: 'Lo reprogramé anoche. Otra vez.' },
  { n: 'El Fantasma', c: 'gtr', cv: 690, kg: 1420, hab: .97, ins: 6000, pre: 30000, fama: 50, col: '#3a3f47', f: 'Nadie me ha visto la cara. Tú tampoco lo harás.' }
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
const DECOS = { doble: 'Franjas', banda: 'Banda lateral', techo: 'Techo', bajo: 'Dos tonos', rayo: 'Diagonal' };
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
const vale = p => p && !p.rota, modelo = c => `${COCHES[c.m].m} ${COCHES[c.m].n}`, nombre = c => c.ap ? '«' + esc2(c.ap) + '»' : modelo(c);
const mio = c => !!c && c.anda && !c.cli; // los coches de clientes no compiten
const faltan = c => MINIMAS.filter(p => !c.p[p] || c.p[p].rota && c.p[p].vista), ocultas = c => MINIMAS.filter(p => c.p[p]?.rota && !c.p[p].vista);
const cond = c => LP.reduce((s, p) => s + (vale(c.p[p]) ? c.p[p].v / 100 : c.p[p] ? .1 : 0) * PIEZAS[p].w, 0) / 100;
const completo = c => LP.reduce((s, p) => s + (c.p[p] ? PIEZAS[p].w : 0), 0) / 100;
const costeNueva = (c, p) => redondo(PIEZAS[p].p * COCHES[c.m].k), costeUsada = (c, p) => redondo(costeNueva(c, p) * .42), costeReparar = (c, p) => redondo((p === 'motor' && c.p?.motor?.o ? MOT(c.p.motor.o).v : costeNueva(c, p)) * .24);
const costeMejora = (c, m) => redondo(MEJORAS[m].p * (.5 + COCHES[c.m].k * .6)), costePintura = c => redondo(140 * (.5 + COCHES[c.m].k * .6) + c.ox * 1.5);
const precioDesguace = c => redondo(COCHES[c.m].v * (.035 + .115 * completo(c)) * (1.08 - c.ox / 500));
// En la campa, los coches buenos cuestan más
const CARO = [1, 1.8, 2.8, 3.5], precioCampa = c => redondo(precioDesguace(c) * CARO[COCHES[c.m].g]);
// De origen y como nuevo vale más; un coche preparado, no
const restaurado = c => c.anda && c.ox <= 5 && !c.mej.length && !c.deco && !c.look && LP.every(p => vale(c.p[p]) && c.p[p].v >= 85 && !c.p[p].o && !c.p[p].mod);
function valor(c) {
  if (c.joya) return redondo(c.joya * .6 * (.4 + .6 * (c.anda ? cond(c) : 0)));
  const C = COCHES[c.m], V = C.v, ox = 1 - c.ox / 100 * .4; if (!c.anda) return redondo(Math.max(precioDesguace(c) * .85, V * (.03 + .1 * cond(c)) * ox));
  const mej = c.mej.reduce((s, m) => s + (m === 'peso' ? -costeMejora(c, m) * .4 : costeMejora(c, m) * .35), 0) + REFORZABLES.reduce((s, p) => s + (c.p[p]?.ref ? costeRefuerzo(c, p) * .3 : 0), 0), base = V * (.13 + .7 * cond(c) ** 1.4) * ox;
  if (C.leg) return redondo(base * (.42 + .58 * original(c) ** 1.6) * (restaurado(c) ? 1.35 : 1) * conCopas(c));
  return redondo((base + mej + (c.look ? costeLook({ m: c.m }, c.look) * .3 : 0) + (mezclado(c) ? Math.max(0, MOT(motorId(c)).v - 1400 * C.k * .5) * (.35 + .45 * entre((fiable(c) - 50) / 45, 0, 1)) * c.p.motor.v / 100 : 0)) * (restaurado(c) ? 1.25 : 1) * conCopas(c));
}
const conCopas = c => 1 + Math.min(.15, (c.tro?.length || 0) * .03);
const minimoAndar = c => MINIMAS.reduce((s, p) => s + (!c.p[p] ? costeUsada(c, p) : c.p[p].rota && c.p[p].vista ? costeReparar(c, p) : 0), 0);
const cabe = (pz, c) => compat(pz, c).r !== 'no';
const precioPieza = z => redondo((MOTORES[z.m]?.x ? MOT(z.m).v : costeNueva({ m: z.m }, z.t)) * (z.rota ? .06 : .1 + z.v / 100 * .25), 5);
const lotePropio = m => { const caro = COCHES[m].v > 12000, r = azar(); return nuevoCoche(m, caro ? (r < .5 ? 'carcasa' : r < .85 ? 'donante' : 'incompleto') : r < .15 ? 'carcasa' : r < .4 ? 'donante' : r < .75 ? 'incompleto' : 'parado'); };
// En Leyenda salen coches de las cuatro gamas por igual
const deTodas = () => { const g = Math.floor(azar() * 4); return NORMALES.filter(m => COCHES[m].g === g); };
// Cinco lotes por camión, casi todos de tu gama. Uno puede ser de más categoría: se ve, pero no se vende a cualquiera
function camion(tope, primero) {
  const pos = NORMALES.filter(m => COCHES[m].g <= tope), l = [];
  if (primero) { const c = nuevoCoche('golf', 'incompleto'); c.col = '#3f5f73'; c.ox = 62; for (const p of LP) c.p[p] = { v: 45 + Math.round(azar() * 20), rota: false, vista: false }; c.p.ruedas = null; c.p.electricidad = null; c.p.refrigeracion.rota = true; l.push(c); }
  while (l.length < 5) l.push(lotePropio(uno(tope > 2 ? deTodas() : azar() < .6 ? pos.filter(m => COCHES[m].g === tope) : pos)));
  if (tope < 3 && (primero || azar() < .8)) l[1 + Math.floor(azar() * 4)] = lotePropio(uno(NORMALES.filter(m => COCHES[m].g === Math.min(3, tope + (azar() < .75 ? 1 : 2)))));
  return l;
}
const MIRAR = [['Motor', ['motor', 'refrigeracion'], 74, 44], ['Bajos', ['suspension', 'escape'], 45, 88], ['Frenos', ['frenos', 'ruedas'], 17, 82], ['Interior', ['interior', 'direccion'], 44, 32], ['Cables y cambio', ['electricidad', 'cambio'], 89, 66]];
const comoEsta = z => !z ? 'no tiene' : z.rota ? 'está para tirar' : z.v > 70 ? 'está muy bien' : z.v > 45 ? 'está aprovechable' : 'está muy gastado';

/* ---------- potencia y carrera ---------- */
function potencia(c) { const g = c.mej.reduce((s, m) => s + (MEJORAS[m].cv || 0), 0), v = p => vale(c.p[p]) ? c.p[p].v : 0; return Math.max(5, Math.round(MOT(motorId(c)).cv * (.55 + .45 * v('motor') / 100) * (c.p.escape && !c.p.escape.rota ? 1 : .96) * (.94 + .06 * v('refrigeracion') / 100) * (1 + g))); }
function ficha(c) {
  const C = COCHES[c.m], g = m => c.mej.includes(m), v = p => vale(c.p[p]) ? c.p[p].v : 0, mo = MOT(motorId(c)), q = p => calidad(c, p);
  return { cv: potencia(c), kg: Math.round((C.kg + KGM[mo.z] - KGM[MOT(c.m).z]) * (g('peso') ? .91 : 1) - (c.p.interior ? 0 : 45) + (ALERON[c.look?.ale || ''].kg || 0)), mar: C.mar, rl: mo.rl, mu: (C.mu || 0) + .62 + .22 * v('ruedas') / 100 + (g('gomas') ? .16 : 0) + .05 * v('suspension') / 100 + .09 * q('ruedas') + .04 * q('suspension') + SUSP[c.look?.alt || ''].mu + (ALERON[c.look?.ale || ''].mu || 0), x4: !!C.x4, fr: (.55 + .3 * v('frenos') / 100 + .15 * v('ruedas') / 100 + (g('gomas') ? .12 : 0) + .16 * q('frenos')) / (1 + exceso(c, 'frenos') * .6), caja: .6 - .25 * v('cambio') / 100 + Math.min(.4, exceso(c, 'cambio') * .8), calor: (1.15 - .4 * v('refrigeracion') / 100 + (g('turbo') ? .5 : 0)) * (1 + Math.min(1.5, exceso(c, 'refrigeracion') * 1.6)) };
}
const curva = r => r <= 0 ? 0 : r > 1 ? .55 : Math.max(.12, Math.sin(Math.min(1, r / .92) * Math.PI / 2) ** 1.35 * (r > .93 ? 1 - (r - .93) * 2.2 : 1)); // r: vueltas entre el máximo
function motorDe(f) {
  const W = f.cv * 735.5 * .82, vmax = Math.cbrt(2 * W / (1.2 * .78)) * 1.02, p = f.mar > 5 ? .24 : f.mar === 5 ? .27 : .31, a = Array.from({ length: f.mar }, (_, i) => p + (1.05 - p) * (i / (f.mar - 1)) ** .95);
  return { f, W, topes: a.map(x => x * vmax), x: 0, v: 0, g: 0, t: 0, sin: 0, plus: 0, calor: 20, empuje: 0, r: .25, roto: false, corte: 0 };
}
const VERDE = [.86, .955];
// Un paso de la simulación. «nitro»: el jugador está apretando de más
function paso(s, dt, nitro) {
  const { f } = s; s.t += dt; const tope = s.topes[s.g], real = s.v / tope; s.r = Math.max(real, s.g === 0 ? Math.min(.72, .3 + s.t * .5) : .2);
  let P = 0; if (s.sin > 0) s.sin -= dt; else if (real >= 1.0) s.corte += dt; else P = s.W * curva(s.r);
  if (s.plus > 0) { s.plus -= dt; P *= 1.09; } if (nitro && !s.roto) { P *= 1.24; s.calor += dt * 19 * f.calor; } else s.calor += dt * (real > .97 ? 9 : 1.1) * f.calor - (nitro ? 0 : dt * 1.4);
  s.calor = Math.max(20, s.calor); if (s.calor >= 100) s.roto = true; if (s.roto) P *= .3;
  const F = Math.min(P / Math.max(s.v, 2.5), f.mu * f.kg * 9.8 * (f.x4 ? .88 : .62)) - .5 * 1.2 * .78 * s.v * s.v - f.kg * .13;
  s.v = Math.max(0, s.v + F / (f.kg + 75) * dt); s.x += s.v * dt; return s;
}
function cambia(s) { if (s.g >= s.f.mar - 1 || s.sin > 0) return null; const r = s.v / s.topes[s.g], q = r >= VERDE[0] && r <= VERDE[1] ? 'perfecto' : r < .7 ? 'pronto' : r < VERDE[0] ? 'casi' : 'tarde'; s.g++; s.sin = s.f.caja * (q === 'perfecto' ? .55 : 1); if (q === 'perfecto') s.plus = .9; return q; }
// Máquina: cuanta más habilidad, más cerca del verde cambia
const rivalCambia = (s, h) => { s.obj ??= .9 + (azar() - .5) * (1 - h) * .55; if (s.v / s.topes[s.g] >= Math.min(.99, s.obj)) { cambia(s); s.obj = null; } };
function simula(f, h = 1, hasta = 402) { const s = motorDe(f); let cien = null; while (s.x < hasta && s.t < 90) { paso(s, .02); rivalCambia(s, h); if (cien === null && s.v >= 27.78) cien = s.t; } return { t: s.t, v: s.v * 3.6, cien }; }
const frenada = f => Math.round(27.78 ** 2 / (2 * 9.8 * f.fr) * 1.02);

/* ---------- partida ---------- */
const VACIA = () => ({ v: 1, din: 3000, fama: 0, xp: 0, gar: 0, coches: [], sel: 0, piezas: [], lotes: null, camiones: 0, gan: [], tot: { ventas: 0, carreras: 0, victorias: 0, arrancados: 0, duelos: 0, retados: 0, concursos: 0, pujas: 0, rutas: 0, encargos: 0, graneros: 0 }, son: true, visto: {}, tope: 0, sube: 0, retos: [], enc: [], cli: {}, gra: null, sinGra: 3, cam: null, cams: [0, 0, 0, 0], esp: [], alb: {}, pre: {}, mec: {}, con: null, radio: 0, sem: 0, deu: 0, mer: 0, vit: [], col: null, sinCol: 9, pro: null, estante: null, sub: null, sinLeg: 0, duelo: null, pedidos: [], jur: [null, null, null, null], copas: { e: 0, p: 0, o: 0, f: 0, s: 0, c: 0, d: 0 } });
let J = VACIA();
const nivel = () => nivelDe(J.xp), garaje = () => GARAJES[J.gar], paga = n => { if (J.din < n) return false; J.din -= n; return true; }, esc2 = t => String(t).replace(/[&<>"']/g, x => '&#' + x.charCodeAt(0) + ';');
function sana(d) { // deja una partida guardada o pegada en un formato seguro
  const b = VACIA(), n = (v, x, m = 0, M = 1e9) => Number.isFinite(+v) ? entre(+v, m, M) : x; if (!d || typeof d !== 'object') return b;
  const pz = z => z && typeof z === 'object' ? { v: Math.round(n(z.v, 50, 0, 100)), rota: !!z.rota, vista: !!z.vista, ...(z.ref ? { ref: 1 } : {}), ...(z.mod ? { mod: 1 } : {}), ...(typeof z.o === 'string' && Object.hasOwn(MOTORES, z.o) ? { o: z.o } : {}) } : null, hex = x => /^#[0-9a-f]{6}$/i.test(x), nm = x => String(x || '').replace(/[<>&"'`]/g, '').slice(0, 18);
  const co = c => c && Object.hasOwn(COCHES, c.m) ? { id: String(c.id).replace(/\W/g, '').slice(0, 16) || id(), m: c.m, col: /^#[0-9a-f]{6}$/i.test(c.col) ? c.col : COCHES[c.m].col[0], ox: Math.round(n(c.ox, 50, 0, 100)), km: n(c.km, 1e5), p: Object.fromEntries(LP.map(p => [p, pz(c.p?.[p])])), mej: [...new Set((Array.isArray(c.mej) ? c.mej : []).filter(m => Object.hasOwn(MEJORAS, m)))], anda: !!c.anda, est: String(c.est || '').slice(0, 12), banco: Array.isArray(c.banco) ? c.banco.slice(0, 2).map(x => ({ cv: n(x?.cv, 0), cien: x?.cien == null ? null : n(x.cien, 0), fr: n(x?.fr, 0) })) : [], pag: n(c.pag, 0), gana: !!c.gana, ...(c.uni ? { uni: Math.floor(n(c.uni, 1, 1, 4)) } : {}), ...(c.joya ? { joya: Math.round(n(c.joya, 1e5, 1e4, 1e7)) } : {}), ...(typeof c.de === 'string' && Object.hasOwn(GENTE, c.de) ? { de: c.de, ...(c.reg ? { reg: Math.floor(n(c.reg, 1, 0, 2)) } : {}) } : {}), ...(typeof c.cli === 'string' && Object.hasOwn(GENTE, c.cli) ? { cli: c.cli } : {}), ...(c.ap ? { ap: nm(c.ap) } : {}), ...(c.deco && (Object.hasOwn(DECOS, c.deco.t) || c.deco.t === 'campeon') && hex(c.deco.c) ? { deco: { t: c.deco.t, c: c.deco.c } } : {}), ...(lookSano(c.look) ? { look: lookSano(c.look) } : {}), ...(Array.isArray(c.tro) ? { tro: [...new Set(c.tro.filter(x => /^[epofscd][0-3]$/.test(x)))] } : {}), ...(c.pres ? { pres: String(c.pres).slice(0, 12) } : {}) } : null, lc = l => (Array.isArray(l) ? l : []).map(co).filter(Boolean);
  const pzOk = z => z && Object.hasOwn(PIEZAS, z.t) && (Object.hasOwn(COCHES, z.m) || z.t === 'motor' && Object.hasOwn(MOTORES, z.m)), gente = k => Object.hasOwn(GENTE, k), vieja = d.tope === undefined, fv = n(d.fama, 0), tope = vieja ? (fv >= 200 ? 3 : fv >= 98 ? 2 : fv >= 30 ? 1 : 0) : Math.floor(n(d.tope, 0, 0, 3));
  const su = d.sub && Array.isArray(d.sub.g) && lc(d.sub.l).length === 4 ? { l: lc(d.sub.l), i: Math.floor(n(d.sub.i, 0, 0, 3)), hecho: !!d.sub.hecho, marca: nm(d.sub.marca), g: d.sub.g.filter(x => gente(x?.[0])).slice(0, 4).map(x => [x[0], Math.floor(n(x[1], 1, 0, ANIMO.length - 1))]) } : null, dr = d.duelo?.R, dg = dr && co(dr.g), du = dg && gente(dr.k) && Object.hasOwn(COCHES, dr.c) ? { id: String(d.duelo.id).slice(0, 16), R: { k: dr.k, n: GENTE[dr.k].n, c: dr.c, cv: n(dr.cv, 100, 5, 3000), kg: n(dr.kg, 1000, 300, 3000), hab: n(dr.hab, .8, 0, 1), col: dg.col, g: dg } } : null;
  const txt = (x, m = 160) => String(x || '').replace(/[<>&"`]/g, '').slice(0, m), req = r => Array.isArray(r) && typeof PIDE === 'object' && Object.hasOwn(PIDE, r[0]) && (r[1] === undefined || typeof r[1] === 'number' || /^(#[0-9a-f]{6}|[a-z]{1,8})$/i.test(r[1])) ? r.slice(0, 2) : null;
  const gar = Math.floor(n(d.gar, 0, 0, GARAJES.length - 1)), coches = lc(d.coches).slice(0, GARAJES[gar].plazas);
  // encargos, granero y campeonato: si algo no cuadra, se descarta sin tocar lo demás
  let enc = (Array.isArray(d.enc) ? d.enc : []).slice(0, 3).map(o => { if (!o || !gente(o.k) || !Array.isArray(o.rq)) return null; const rq = o.rq.map(req).filter(Boolean), z = { id: txt(o.id, 16), k: o.k, t: o.t === 'b' ? 'b' : 'a', f: txt(o.f), rq }; if (!rq.length) return null; if (z.t === 'b') return { ...z, x: n(o.x, 1.2, 1, 1.8) }; z.pago = Math.round(n(o.pago, 500, 0, 5e5)); if (o.on) { const c = coches.find(c => c.id === o.cid); if (!c) return null; c.cli = o.k; return { ...z, on: true, cid: c.id }; } const c = o.c && co(o.c); return c ? { ...z, c } : null; });
  coches.forEach(c => { if (c.cli && !enc.some(o => o?.on && o.cid === c.id)) delete c.cli; }); const gc = d.gra && co(d.gra.c), gra = gc ? { c: gc, k: txt(d.gra.k, 40), p: Math.round(n(d.gra.p, 1000, 0, 1e6)), h: (Array.isArray(d.gra.h) ? d.gra.h : []).slice(0, 3).map(x => txt(x)), ve: d.gra.ve ? 1 : 0 } : null;
  const cv = (Array.isArray(d.con?.v) ? d.con.v : []).map(x => { const c = x && co(x.c); return c && { c, pr: Math.round(n(x.pr, 1000, 0, 1e7)) }; }).filter(Boolean).slice(0, 10), con = d.con && typeof d.con === 'object' ? { n: Math.floor(n(d.con.n, 0, 0, 2)), v: cv, ven: Math.floor(n(d.con.ven, 0)), of: (Array.isArray(d.con.of) ? d.con.of : []).filter(o => o && gente(o.k) && cv.some(x => x.c.id === o.id)).slice(0, 3).map(o => ({ id: o.id, k: o.k, max: n(o.max, 0, 0, 1e7), of: Math.round(n(o.of, 0, 0, 1e7)), pa: Math.floor(n(o.pa, 1, 0, 3)), es: Math.floor(n(o.es, 3, 0, 9)) })) } : null;
  const cn = d.cam && Math.floor(n(d.cam.n, -1, -1, 3)), cam = d.cam && cn >= 0 && typeof CAMPS === 'object' ? { n: cn, i: Math.floor(n(d.cam.i, 0, 0, CAMPS[cn].ev.length)), p: [0, 1, 2, 3].map(i => Math.floor(n(d.cam.p?.[i], 0, 0, 99))), ...(Array.isArray(d.cam.co) && d.cam.co.length === 3 && d.cam.co.every(m => Object.hasOwn(COCHES, m)) ? { co: [...d.cam.co], cl: [0, 1, 2].map(i => /^#[0-9a-f]{6}$/i.test(d.cam.cl?.[i]) ? d.cam.cl[i] : COCHES[d.cam.co[i]].col[0]) } : {}), ...(typeof d.cam.ev === 'string' && [...d.cam.ev].sort().join() === [...CAMPS[cn].ev].sort().join() ? { ev: d.cam.ev } : {}), ju: Array.isArray(d.cam.ju) && d.cam.ju.length === 3 && d.cam.ju.every(gente) ? [...d.cam.ju] : null } : null;
  return { ...b, enc, gra, cam, con, mer: n(d.mer, 0, 0, 9), sinCol: Math.floor(n(d.sinCol, 9, 0, 99)), vit: [...new Set((Array.isArray(d.vit) ? d.vit : []).filter(i => Number.isInteger(i) && i >= 0 && i < 8))], pro: d.pro && typeof d.pro === 'object' && n(d.pro.f, 0) >= 1 ? { f: Math.floor(n(d.pro.f, 1, 1, 8)), r: Math.floor(n(d.pro.r, 0, 0, 6)), col: /^#[0-9a-f]{6}$/i.test(d.pro.col) ? d.pro.col : '#b8451c' } : null, col: d.col && Number.isInteger(d.col.i) && d.col.i >= 0 && d.col.i < 8 && Array.isArray(d.col.R) && d.col.R.every(r => Array.isArray(r) && gente(r[0])) ? { i: d.col.i, es: Math.floor(n(d.col.es, 5, 0, 20)), p: Math.round(n(d.col.p, 1e5, 1e4, 1e7)), lid: gente(d.col.lid) ? d.col.lid : '', R: d.col.R.slice(0, 3).map(r => [r[0], Math.round(n(r[1], 0, 0, 1e7))]) } : null, sem: Math.floor(n(d.sem, 0, 0, 7)), deu: Math.round(n(d.deu, 0, 0, 1e7)), radio: Math.floor(n(d.radio, 0, 0, 3)), mec: Object.fromEntries(Object.keys(d.mec || {}).filter(k => typeof MEC === 'object' && Object.hasOwn(MEC, k)).map(k => [k, { c: coches.some(c => c.id === d.mec[k]?.c) ? d.mec[k].c : null, h: Math.floor(n(d.mec[k]?.h, 0, 0, 1e6)) }])), alb: Object.fromEntries(Object.keys(d.alb || {}).filter(m => Object.hasOwn(COCHES, m)).map(m => [m, 1])), pre: Object.fromEntries(Object.keys(d.pre || {}).filter(k => /^s[0-5]$/.test(k)).map(k => [k, 1])), sinGra: n(d.sinGra, 3, 0, 99), cli: Object.fromEntries(Object.keys(d.cli || {}).filter(gente).map(k => [k, Math.floor(n(d.cli[k], 0, 0, 9))])), cams: [0, 1, 2, 3].map(i => Math.floor(n(d.cams?.[i] === true ? 1 : d.cams?.[i], 0, 0, 99))), esp: (Array.isArray(d.esp) ? d.esp : []).filter(i => (Number.isInteger(i) && i >= 0 && i < 400)).slice(0, 4), din: Math.round(n(d.din, 0)), fama: Math.round(Math.max(fv, vieja ? GAMAS[tope].f : 0)), tope, sube: Math.floor(n(d.sube, 0, 0, 3)), retos: (Array.isArray(d.retos) ? d.retos : []).filter(i => RETOS[i]), estante: Array.isArray(d.estante) && d.estante.filter(pzOk).length === 4 ? d.estante.map(z => ({ t: z.t, m: z.m, ...pz(z) })) : null, pedidos: (Array.isArray(d.pedidos) ? d.pedidos : []).filter(p => p && Object.hasOwn(MOTORES, p.m)).slice(0, 2).map(p => ({ m: p.m, v: Math.round(n(p.v, 88, 1, 100)), f: Math.floor(n(p.f, 2, 0, 2)) })), copas: Object.fromEntries('epofscd'.split('').map(k => [k, Math.floor(n(d.copas?.[k], 0, 0, 999))])), jur: [0, 1, 2, 3].map(i => { const x = d.jur?.[i]; return Array.isArray(x) && x.length === 3 && x.every(gente) ? [...x] : null; }), sub: su, sinLeg: n(d.sinLeg, 0, 0, 60), duelo: du && coches.some(c => c.id === du.id) ? du : null, xp: Math.round(n(d.xp, 0)), gar, coches, sel: Math.floor(n(d.sel, 0, 0, Math.max(0, coches.length - 1))), piezas: (Array.isArray(d.piezas) ? d.piezas : []).filter(pzOk).slice(0, 70).map(z => ({ t: z.t, m: z.m, ...pz(z) })), lotes: d.lotes && !(vieja && tope === 0) ? lc(d.lotes) : null, camiones: n(d.camiones, 0), gan: (Array.isArray(d.gan) ? d.gan : []).filter(i => RIVALES[i]), tot: Object.fromEntries(Object.keys(b.tot).map(k => [k, n(d.tot?.[k], 0)])), son: d.son !== false, ...(d.d3 === false ? { d3: false } : {}), visto: Object.fromEntries(Object.keys(d.visto || {}).slice(0, 60).map(k => [k, 1])) };
}
