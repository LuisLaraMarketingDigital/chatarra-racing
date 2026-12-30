// Reglas de la 0.3: gamas por fama, qué motor cabe en qué coche, pujadores, duelos, legendarios y retos. Aquí tampoco se dibuja nada.
const GAMAS = [{ n: 'Gama baja', f: 0 }, { n: 'Gama media', f: 60 }, { n: 'Gama alta', f: 230 }, { n: 'Leyenda', f: 520 }];
for (const [g, l] of ['ibiza fiesta unot s600 corsa golf saxo s124 r5 mx5 p205', 'corrado crx calibra clio leon vento a3 civic v850 m190 sti i30n m5', 'e46 s2000 rx7 sierra m3 quattro rs4 a45 focus evo delta escort', 'fk8 r35 yaris m2 rs3 megane supra gtr'].entries()) l.split(' ').forEach(m => COCHES[m].g = g);
// Históricos: valen por lo que son, no por lo que corren. Solo salen en subasta
Object.assign(COCHES, {
  dos: { m: 'Citroën', n: '2CV', a: 1948, cv: 9, kg: 500, mar: 4, rl: 3500, t: 'S', k: .62, v: 12500, g: 1, leg: 1, col: ['#8a8f92', '#8d9a8a'], h: 'Nació para que un campesino cruzara un sembrado con una cesta de huevos sin romper ninguno.' },
  mini: { m: 'Morris', n: 'Mini-Minor', a: 1959, cv: 34, kg: 600, mar: 4, rl: 5500, t: 'S', k: .75, v: 15000, g: 1, leg: 1, col: ['#8a2622', '#2f4a3a', '#d8d2c0'], h: 'Puso el motor atravesado para ahorrar sitio. Hoy casi todos los coches pequeños lo llevan así.' },
  esca: { m: 'Volkswagen', n: 'Escarabajo', a: 1954, cv: 30, kg: 730, mar: 4, rl: 3700, t: 'S', k: .72, v: 14500, g: 1, leg: 1, col: ['#7fa3a6', '#3c4a42', '#c9c2ae'], h: 'Motor detrás y refrigerado por aire. Se fabricó durante más de sesenta años.' },
  cuatro: { m: 'Renault', n: '4', a: 1961, cv: 26, kg: 600, mar: 3, rl: 4500, t: 'S', k: .55, v: 10500, g: 1, leg: 1, col: ['#c9c2ae', '#6f8fa3', '#a83a2a'], h: 'El de los carteros, los curas y los Reyes Magos. El portón trasero era una rareza.' },
  l1400: { m: 'SEAT', n: '1400', a: 1953, cv: 44, kg: 1200, mar: 4, rl: 4400, t: 'M', k: 1.15, v: 24000, g: 1, leg: 1, col: ['#23262b', '#4a4f45'], h: 'El primer SEAT de la historia. Salió de la Zona Franca de Barcelona en 1953.' },
  ds: { m: 'Citroën', n: 'DS 19', a: 1955, cv: 75, kg: 1200, mar: 4, rl: 4500, t: 'L', k: 1.8, v: 42000, g: 2, leg: 1, col: ['#2f3f4f', '#23262b', '#8f8a78'], h: 'Suspensión de aceite y gas en 1955. En el salón de París la gente hizo cola para verlo.' },
  // Los más antiguos: solo aparecen en graneros
  fordt: { m: 'Ford', n: 'T', a: 1908, cv: 20, kg: 540, mar: 2, rl: 1800, t: 'M', k: 1.0, v: 22000, g: 1, leg: 1, gran: 1, col: ['#23262b', '#2f4a3a', '#5e1220'], h: 'El primero que se montó en cadena. Puso a medio mundo sobre ruedas, y al principio se arrancaba a manivela.' },
  v832: { m: 'Ford', n: 'V8', a: 1932, cv: 65, kg: 1040, mar: 3, rl: 3400, t: 'L', k: 1.9, v: 46000, g: 2, leg: 1, gran: 1, col: ['#5e1220', '#23262b', '#2f4a3a'], h: 'El primer V8 a precio de coche normal. Años después, los jóvenes lo recortaron y nacieron los hot rods.' },
  trac: { m: 'Citroën', n: 'Traction Avant 7A', a: 1934, cv: 32, kg: 900, mar: 3, rl: 3200, t: 'M', k: 1.35, v: 30000, g: 2, leg: 1, gran: 1, col: ['#20242a', '#5e1220', '#8f8a78'], h: 'Tracción delantera y carrocería sin chasis en 1934. Tan adelantado que casi arruina a la marca.' },
  topo: { m: 'Fiat', n: '500 Topolino', a: 1936, cv: 13, kg: 535, mar: 4, rl: 4000, t: 'S', k: .62, v: 15500, g: 0, leg: 1, gran: 1, col: ['#7fa3a6', '#5e1220', '#c9b98a'], h: 'Lo llamaron «ratoncito» por la cara. Tenía dos plazas y solo trece caballos.' },
  cv4: { m: 'Renault', n: '4CV', a: 1947, cv: 17, kg: 560, mar: 3, rl: 4000, t: 'S', k: .58, v: 12500, g: 0, leg: 1, gran: 1, col: ['#c9b98a', '#6f8fa3', '#20242a'], h: 'Se diseñó a escondidas durante la guerra. Fue el primer coche francés que pasó del millón.' },
  bisc: { m: 'Biscúter', n: '100', a: 1953, cv: 9, kg: 240, mar: 3, rl: 4500, t: 'S', k: .40, v: 9800, g: 0, leg: 1, gran: 1, col: ['#7c8084', '#2f5a3c', '#b02b22'], h: 'Barcelonés y diminuto. Los primeros no tenían puertas ni marcha atrás: para maniobrar, se empujaba.' },
  // Premios de la revista: no se venden en ningún sitio
  s1430: { m: 'SEAT', n: '1430 Especial 1800', a: 1975, cv: 118, kg: 1010, mar: 5, rl: 6400, t: 'M', k: 1.7, v: 34000, g: 0, leg: 1, uni: 1, pre: 1, col: ['#c95a1c'], h: 'Con cara de coche familiar y corazón de rally. En las curvas de los puertos españoles no perdonaba.' },
  r5t: { m: 'Renault', n: '5 Turbo', a: 1980, cv: 160, kg: 970, mar: 5, rl: 6500, t: 'M', k: 2.6, v: 62000, g: 1, leg: 1, uni: 1, pre: 1, col: ['#b02b22'], h: 'Quitaron los asientos de atrás y pusieron ahí el motor. Un utilitario con caderas de luchador.' },
  rs200: { m: 'Ford', n: 'RS200', a: 1984, cv: 250, kg: 1180, mar: 5, rl: 7000, t: 'L', k: 3.6, v: 98000, g: 2, leg: 1, uni: 1, pre: 1, col: ['#d9d8d2'], x4: 1, h: 'Nació para el Grupo B de rallies, que se prohibió enseguida. Solo se hicieron unos doscientos.' },
  t2000: { m: 'Toyota', n: '2000 GT', a: 1967, cv: 150, kg: 1120, mar: 5, rl: 7000, t: 'M', k: 4.2, v: 130000, g: 3, leg: 1, uni: 1, pre: 1, col: ['#b3261e'], h: 'El coche que demostró que en Japón también se hacían deportivos de ensueño. Hay poco más de trescientos.' },
  pega: { m: 'Pegaso', n: 'Z-102', a: 1951, cv: 175, kg: 990, mar: 5, rl: 6500, t: 'M', k: 4.6, v: 150000, g: 3, leg: 1, uni: 1, pre: 1, col: ['#5e1220'], h: 'Una fábrica de camiones de Barcelona hizo uno de los coches más rápidos del mundo. Salieron menos de cien.' },
  hisp: { m: 'Hispano-Suiza', n: 'H6', a: 1919, cv: 135, kg: 2000, mar: 3, rl: 3000, t: 'XL', k: 4.8, v: 165000, g: 3, leg: 1, uni: 1, pre: 1, col: ['#16264a'], h: 'Lo que conducían los reyes. Marca nacida en Barcelona, con motor heredero de los de avión y una cigüeña en el capó.' },
  proto: { m: 'Prototipo', n: 'Chatarra GT', a: 2026, cv: 380, kg: 980, mar: 6, rl: 9000, t: 'XL', k: 4, v: 200000, g: 3, leg: 1, uni: 1, col: ['#b8451c'], h: 'Lo has hecho tú.' },
  strat: { m: 'Lancia', n: 'Stratos HF', a: 1973, cv: 190, kg: 980, mar: 5, rl: 7000, t: 'M', k: 3.6, v: 95000, g: 3, leg: 1, uni: 1, col: ['#b3261e'], h: 'Se diseñó solo para ganar rallies: corto, bajo y con el motor detrás de los asientos. Fue campeón del mundo tres años seguidos.' }
});
const LEGS = Object.keys(COCHES).filter(m => COCHES[m].leg && !COCHES[m].uni && !COCHES[m].gran), ANTIG = Object.keys(COCHES).filter(m => COCHES[m].gran), NORMALES = Object.keys(COCHES).filter(m => !COCHES[m].leg);

/* ---------- motores ---------- */
// f: familia · p: T atravesado, L a lo largo, R detrás · z: tamaño de 1 a 5 · i: dibujo
const MOTORES = {};
const TIPOS = { proto: 'propio R 5 vr', s600: 'fiat100 R 1 v16', corsa: 'gm1 T 2 moderno', golf: 'ea827 T 2 v16', saxo: 'tu T 2 moderno', s124: 'biarbol L 3 v16', r5: 'cleon L 2 turbo', mx5: 'mazdab L 3 v16', p205: 'xu T 3 v16', clio: 'f7r T 3 v16', leon: '18t T 3 turbo', vento: 'vr6 T 4 vr', a3: 'tfsi T 3 turbo', civic: 'k T 3 v16', v850: 'volvo5 T 4 turbo', m190: 'm102 L 3 v16', sti: 'ej L 4 boxer', i30n: 'theta T 3 moderno', m5: 's62 L 5 vr', m3: 's14 L 3 v16', quattro: 'audi5 L 4 turbo', rs4: 'v6bi L 5 vr', a45: 'm133 T 3 moderno', focus: 'eco T 3 moderno', evo: '4g63 T 3 turbo', delta: 'biarbolt T 3 turbo', escort: 'yb L 3 turbo', yaris: 'g16 T 3 moderno', m2: 'n55 L 5 seis', rs3: 'audi5t T 4 moderno', megane: 'f4r T 3 moderno', supra: '2jz L 5 seis', gtr: 'rb L 5 seis', dos: 'cit2 L 1 boxer', mini: 'seriea T 2 v16', esca: 'vwaire R 1 boxer', cuatro: 'ren4 L 1 v16', l1400: 'fiat1400 L 3 v16', ds: 'citds L 3 v16', strat: 'dino R 4 vr', ibiza: 'sysp T 2 v16', fiesta: 'cvh T 2 v16', unot: 'fiatt T 2 turbo', corrado: 'ea827 T 2 turbo', crx: 'b16 T 2 v16', calibra: 'gm2 T 3 turbo', e46: 's54 L 5 seis', s2000: 'hf L 3 v16', rx7: 'rotor L 2 turbo', sierra: 'yb L 3 turbo', fk8: 'k20c T 3 moderno', r35: 'vr38 L 5 vr', fordt: 'fordt L 3 v16', v832: 'flat L 4 vr', trac: 'citds L 3 v16', topo: 'topol L 1 v16', cv4: 'ren4 R 1 v16', bisc: 'villiers T 1 v16', s1430: 'biarbol L 3 v16', r5t: 'cleon R 2 turbo', rs200: 'bdt R 4 turbo', t2000: 'tresm L 4 seis', pega: 'pegaso L 4 vr', hisp: 'hisso L 5 seis' };
const HUECO = { s600: 1, corsa: 2, golf: 2, saxo: 2, s124: 3, r5: 2, mx5: 3, p205: 3, clio: 3, leon: 3, vento: 4, a3: 4, civic: 3, v850: 4, m190: 4, sti: 4, i30n: 3, m5: 5, m3: 4, quattro: 4, rs4: 5, a45: 3, focus: 3, evo: 3, delta: 3, escort: 4, yaris: 3, m2: 5, rs3: 4, megane: 3, supra: 5, gtr: 5, dos: 1, mini: 1, esca: 1, cuatro: 2, l1400: 3, ds: 3, strat: 4, proto: 5, ibiza: 2, fiesta: 2, unot: 2, corrado: 4, crx: 3, calibra: 4, e46: 5, s2000: 4, rx7: 4, sierra: 4, fk8: 3, r35: 5, fordt: 3, v832: 4, trac: 3, topo: 1, cv4: 1, bisc: 1, s1430: 3, r5t: 3, rs200: 4, t2000: 4, pega: 4, hisp: 5 };
for (const [m, t] of Object.entries(TIPOS)) { const [f, p, z, i] = t.split(' '), C = COCHES[m]; MOTORES[m] = { n: `Motor de ${C.n}`, de: `${C.m} ${C.n}`, cv: C.cv, rl: C.rl, f, p, z: +z, i, v: redondo(Math.max(1400 * C.k, 400 + C.cv * 10)) }; }
// Sueltos, de coches que no se conducen
const SUELTOS = {
  x903: ['903 de 52 cv', 'SEAT 850 Sport', 52, 6300, 'fiat100 R 1 v16'], x127: ['903 de 47 cv', 'SEAT 127', 47, 6000, 'fiat100 R 1 v16'],
  x112: ['1.0 de 70 cv', 'Autobianchi A112 Abarth', 70, 6600, 'fiat100 R 1 v16'],
  xne: ['2.0 de 8 válvulas', 'Opel Kadett', 115, 5800, 'gm2 T 3 v16'], xxe: ['2.0 16V C20XE', 'Opel Kadett GSi 16V', 150, 6700, 'gm2 T 3 v16'], xlet: ['2.0 Turbo C20LET', 'Opel Calibra Turbo', 204, 6300, 'gm2 T 3 turbo'],
  xmi: ['1.9 16V Mi16', 'Peugeot 405 Mi16', 160, 7000, 'xu T 3 v16'], xgti6: ['2.0 16V GTI-6', 'Peugeot 306 GTI-6', 167, 7200, 'xu T 3 v16'],
  xkr: ['1.8 16V', 'Volkswagen Golf GTI 16V', 139, 6900, 'ea827 T 2 v16'], xg60: ['1.8 G60 con compresor', 'Volkswagen Corrado', 160, 6200, 'ea827 T 2 turbo'], x18t: ['1.8 Turbo de 20 válvulas', 'Volkswagen Golf IV GTI', 150, 6500, '18t T 3 turbo'], xvr6: ['2.8 VR6', 'Volkswagen Golf VR6', 174, 6500, 'vr6 T 4 vr'], xr32: ['3.2 VR6', 'Volkswagen Golf R32', 241, 6700, 'vr6 T 4 vr'],
  x131: ['2000 biárbol', 'SEAT 131', 114, 6200, 'biarbol L 3 v16'], xab: ['2.0 16V Abarth', 'Fiat 131 Abarth', 140, 7000, 'biarbol L 3 v16'], xr5t: ['1.4 Turbo de 160 cv', 'Renault 5 Turbo', 160, 6600, 'cleon L 2 turbo'],
  xbp: ['1.8 de MX-5', 'Mazda MX-5 1.8', 131, 7000, 'mazdab L 3 v16'], xf20: ['2.0 VTEC', 'Honda S2000', 240, 8900, 'hf L 3 v16'], xk20: ['2.0 K20A', 'Honda Integra Type R', 220, 8400, 'k T 3 v16'], xf4r: ['2.0 16V', 'Renault Clio RS', 172, 6800, 'f4r T 3 v16'],
  xs50: ['3.0 seis en línea', 'BMW M3 E36', 286, 7200, 's50 L 5 seis'], xm25: ['2.5 16V', 'Mercedes 190 E 2.5-16', 204, 7200, 'm102 L 3 v16'], xm32: ['3.2 seis en línea', 'Mercedes E 320', 220, 6200, 'm104 L 5 seis'], xej: ['2.5 bóxer Turbo', 'Subaru Impreza 2.5', 300, 6800, 'ej L 4 boxer'], x22b: ['2.2 bóxer Turbo', 'Subaru Impreza 22B', 280, 7000, 'ej L 4 boxer'], x204: ['2.0 bóxer Turbo', 'Subaru Impreza S204', 320, 7500, 'ej L 4 boxer'],
  // Para coches serios
  xsr20: ['2.0 Turbo SR20DET', 'Nissan Silvia S15', 250, 7000, 'sr L 3 turbo'], x4b11: ['2.0 Turbo 4B11', 'Mitsubishi Lancer Evo X', 295, 7000, '4b11 T 3 turbo'], x888: ['2.0 TSI', 'Volkswagen Golf R', 300, 6600, 'ea888 T 3 moderno'], xk20c: ['2.0 Turbo K20C', 'Honda Civic Type R FK8', 320, 7000, 'k20c T 3 moderno'], xm139: ['2.0 Turbo M139', 'Mercedes-AMG A 45 S', 421, 7200, 'm139 T 3 moderno'],
  xb58: ['3.0 seis Turbo B58', 'Toyota GR Supra', 340, 6500, 'b58 L 5 seis'], xs54: ['3.2 seis S54', 'BMW M3 E46', 343, 7900, 's54 L 5 seis'], xs65: ['4.0 V8 S65', 'BMW M3 E92', 420, 8300, 's65 L 5 vr'], xs85: ['5.0 V10 S85', 'BMW M5 E60', 507, 8250, 's85 L 5 vr'], xv8a: ['4.2 V8 FSI', 'Audi RS 4 B7', 420, 8250, 'v8fsi L 5 vr'], xls: ['6.2 V8 LS3', 'Chevrolet Camaro SS', 432, 6600, 'ls L 5 vr'], xvr38: ['3.8 V6 biturbo', 'Nissan GT-R R35', 485, 7000, 'vr38 L 5 vr']
};
for (const [id, [n, de, cv, rl, t]] of Object.entries(SUELTOS)) { const [f, p, z, i] = t.split(' '); MOTORES[id] = { n, de, cv, rl, f, p, z: +z, i, x: 1, v: redondo(500 + cv * 11) }; }
// Mezclas que se han hecho de verdad. d: entra directo · a: con adaptación
const CASOS = {
  s600: { x903: 'd Misma familia: es el apaño de toda la vida', x127: 'd Misma familia: con la campana del 600 entra' },
  corsa: { xne: 'a Hay soportes hechos para meterlo', xxe: 'a El clásico: hay soportes hechos, y pide refuerzos', xlet: 'a Cabe con los soportes del 16V, pero es una bestia' },
  golf: { xkr: 'd Misma familia, con más válvulas', xg60: 'd Misma familia, con compresor', x18t: 'a Se hace mucho: soportes, cambio y electrónica', leon: 'a Es un 1.8 Turbo: soportes, cambio y electrónica', xvr6: 'a Muy justo, pero hay soportes', xr32: 'a Muy justo, y pesa en el morro' },
  vento: { x18t: 'a Se hace mucho: soportes, cambio y electrónica', leon: 'a Es un 1.8 Turbo: soportes, cambio y electrónica' }, a3: { xr32: 'd De fábrica hubo un A3 con motor VR6', rs3: 'a El RS 3 lleva cinco cilindros, así que sitio hay', x888: 'a Su sucesor: soportes y electrónica' },
  saxo: { xgti6: 'a Cabe apretado, con soportes a medida', xmi: 'a Cabe apretado, con soportes a medida' },
  p205: { xmi: 'd Misma familia: la mejora más conocida', xgti6: 'a Misma familia, con otra electrónica' },
  s124: { x131: 'd Mismo biárbol, más grande', xab: 'a Mismo bloque, pero la culata pide sitio' },
  r5: { xr5t: 'a Mismo bloque, pero el suyo iba detrás' }, mx5: { xbp: 'd Es el que llevó después', xf20: 'a Hay kits, y sube hasta 8.900 vueltas' },
  civic: { xk20: 'd Hermano mayor: entra tal cual' }, clio: { xf4r: 'a Primo cercano: soportes y electrónica', megane: 'a Primo con turbo: hay que hacerle sitio' },
  m190: { xm25: 'd El hermano grande', xm32: 'a El seis en línea entra justo' }, m3: { xs50: 'a El del M3 siguiente. Entra justo', supra: 'a Se ha hecho, con mucha fabricación', m5: 'a Un V8 ahí dentro. Hay gente que lo ha hecho' },
  leon: { x18t: 'd El mismo motor con menos apriete', xvr6: 'a Mismo vano que un Golf IV', xr32: 'a Mismo vano que un Golf IV' }, sti: { xej: 'd Mismo bóxer, más grande' }
};
// Mezclas conocidas de los coches de la 0.9
Object.assign(CASOS, { ibiza: { x18t: 'a Se hace: soportes, cambio y electrónica', leon: 'a El hermano mayor, con turbo: soportes y electrónica' }, corrado: { xvr6: 'd De fábrica hubo un Corrado con motor VR6', xr32: 'a El VR6 grande. Mismo vano, otra electrónica' }, crx: { xk20: 'a Hay soportes hechos, y es la mezcla más buscada', civic: 'a Hay soportes hechos para el K20' }, rx7: { xls: 'a Un V8 donde iba el rotativo. Hay kits hechos' }, sierra: { escort: 'd El mismo motor Cosworth' }, fiesta: { x127: 'a Pequeño, pero entra' }, unot: { delta: 'a Se ha hecho, con mucha fabricación' }, e46: { xs65: 'a El V8 del M3 siguiente. Muy justo', xs85: 'a Un V10 ahí dentro. Hay gente que lo ha hecho' } }); delete CASOS.fiesta;
// Motores que antes venían sueltos y ahora tienen su coche: los que ya tengas siguen valiendo, pero no salen repetidos
const REPES = { xg60: 'corrado', xlet: 'calibra', xk20c: 'fk8', xs54: 'e46', xf20: 's2000', xvr38: 'r35' }; for (const [v, c] of Object.entries(REPES)) { MOTORES[v].viejo = 1; for (const m in CASOS) if (CASOS[m][v] && !CASOS[m][c] && m !== c) CASOS[m][c] = CASOS[m][v]; }
const MOT = x => MOTORES[x] || MOTORES.golf, KGM = [0, 85, 110, 145, 185, 220], motorId = c => c.p.motor?.o || c.m;
function encaja(m, o) {
  if (m === o) return { r: 'propio', por: 'El suyo de fábrica', coste: 0, niv: 0 }; const A = MOT(m), B = MOT(o), caso = CASOS[m]?.[o], no = por => ({ r: 'no', por, coste: 0, niv: 0 });
  const da = (r, por, niv) => ({ r, por, niv, coste: r === 'directo' ? redondo(80 + B.cv * .8) : redondo((260 + B.cv * 5 + Math.max(0, B.cv - 200) * 12) * (niv > 1 ? 1.35 : 1) * (COCHES[m].x4 ? 1.5 : 1)) });
  if (caso) return caso[0] === 'd' ? da('directo', caso.slice(2), 0) : da('adaptado', caso.slice(2), B.z > HUECO[m] + 1 || B.cv > 200 ? 2 : 1);
  if (A.f === B.f) return da('directo', 'Misma familia de motor', 0);
  if (A.p === 'R' || B.p === 'R') return no(A.p === 'R' ? 'Aquí el motor va detrás: solo valen los de su familia' : 'Ese motor iba detrás; delante no hay forma');
  if (A.i === 'boxer' && A.p === 'L' && A.z === 4 || B.i === 'boxer') return no(B.i === 'boxer' ? 'El bóxer es muy ancho y choca con los largueros' : 'El vano está hecho para un bóxer, plano y ancho');
  if (A.p !== B.p) return no(B.p === 'L' ? 'Va a lo largo, y en este coche el motor va atravesado' : 'Va atravesado, y en este coche el motor va a lo largo');
  if (B.z > HUECO[m] + 1) return no('No cabe ni quitando el frontal'); if (B.z > HUECO[m]) return da('adaptado', 'Cabe recortando el vano y con soportes nuevos', 2);
  return da('adaptado', COCHES[m].x4 ? 'Soportes, electrónica y unirlo a la tracción total' : 'Soportes y electrónica a medida', B.cv > 200 || COCHES[m].x4 ? 2 : 1);
}
const TALLAS = ['S', 'M', 'L', 'XL'];
// Lo mismo para cualquier pieza
function compat(z, c) {
  if (z.t === 'motor') return encaja(c.m, z.m); if (z.m === c.m || PIEZAS[z.t].c === 'todos') return { r: 'directo', por: '', coste: 0, niv: 0 };
  if (z.t === 'cambio') { const mo = motorId(c); return z.m === mo ? { r: 'directo', por: 'Es el del motor que llevas', coste: 0, niv: 0 } : MOT(z.m).f === MOT(mo).f && MOT(z.m).p === MOT(mo).p ? { r: 'adaptado', por: 'De la misma familia que el motor', coste: redondo(costeNueva(c, 'cambio') * .3), niv: 1 } : { r: 'no', por: 'El cambio tiene que casar con el motor' }; }
  if (!COCHES[z.m]) return { r: 'no', por: '' }; const d = Math.abs(TALLAS.indexOf(COCHES[z.m].t) - TALLAS.indexOf(COCHES[c.m].t)); return d === 0 ? { r: 'directo', por: 'Misma talla', coste: 0, niv: 0 } : d === 1 ? { r: 'adaptado', por: 'Hay que adaptar anclajes', coste: redondo(costeNueva(c, z.t) * .3), niv: 1 } : { r: 'no', por: 'Es de otra talla' };
}
// Cuánto mejora una pieza por venir de un coche más serio
// ---- estilo: lo que se ve, y a veces también se nota
const LLANTAS = { cinco: 'Cinco brazos', cinco2: 'Cinco finos', cinco3: 'Cinco anchos', seis2: 'Seis brazos', siete: 'Siete brazos', multi: 'Multirradio', radial: 'Radial', malla: 'Malla', turbina: 'Turbina', tres: 'Tres brazos', agujeros: 'Clásica', chapa: 'Chapa' }, LLCOL = { '': 'Plata', negro: 'Negro', oro: 'Oro', bronce: 'Bronce', blanco: 'Blanco', rojo: 'Rojo' };
const SUSP = { '': { n: 'De serie', d: 'Como salió de fábrica', p: 80, y: 0, mu: 0 }, baja: { n: 'Rebajada', d: '3 cm menos. Agarra algo más', p: 220, y: -.03, mu: .012 }, suelo: { n: 'Al suelo', d: '6 cm menos. Es la que más agarra', p: 420, y: -.055, mu: .025 }, alta: { n: 'Elevada', d: '5 cm más. Muy vista, pero agarra menos', p: 180, y: .05, mu: -.02 } };
const FAROS = { '': { n: 'De serie', d: 'Luz cálida', p: 40 }, xenon: { n: 'Xenón', d: 'Luz blanca azulada', p: 120 }, ambar: { n: 'Amarillos', d: 'Como los de competición', p: 90 } };
const NEON = { '': { n: 'Nada' }, azul: { n: 'Azul', c: '#1f6bff' }, verde: { n: 'Verde', c: '#1fe05a' }, rojo: { n: 'Rojo', c: '#ff2418' }, morado: { n: 'Morado', c: '#9a2bff' }, blanco: { n: 'Blanco', c: '#cfdcff' } };
const ALERON = { '': { n: 'El de serie', d: '', p: 60 }, no: { n: 'Sin alerón', d: 'Línea limpia', p: 60 }, labio: { n: 'Labio', d: 'Discreto', p: 90 }, pato: { n: 'Cola de pato', d: 'Clásico. Agarra algo más', p: 140, mu: .006 }, gt: { n: 'GT', d: 'Alto, con soportes. Agarra más y pesa 8 kilos', p: 300, mu: .018, kg: 8 }, doble: { n: 'Rally doble', d: 'Dos pisos. Es el que más agarra y pesa 14 kilos', p: 380, mu: .026, kg: 14 } };
const ACABADO = { '': { n: 'Brillo' }, metal: { n: 'Metalizado' }, mate: { n: 'Mate' } };
const costeUno = (c, p) => redondo(p * (.5 + COCHES[c.m].k * .6)), LOOKP = { alt: SUSP, faros: FAROS, ale: ALERON };
const costeLook = (c, n) => { const a = c.look || {}, ig = k => (a[k] || '') === (n[k] || ''); let s = 0; for (const k in LOOKP) if (!ig(k)) s += costeUno(c, LOOKP[k][n[k] || ''].p); if (!ig('ll') || !ig('llc')) s += costeUno(c, 260); if (!ig('neon')) s += costeUno(c, n.neon ? 150 : 30); if (!ig('aux')) s += costeUno(c, n.aux ? 130 : 30); if (!ig('alc') && ig('ale')) s += costeUno(c, 40); return s; };
const cambiosLook = c => ['ll', 'alt', 'faros', 'neon', 'aux', 'ale', 'fin'].filter(k => c.look?.[k]).length + (c.look?.llc && !c.look.ll ? 1 : 0);
const look3 = c => { const l = c.look || {}; return { ...(l.ll ? { ll: l.ll + '-plata', llc: l.llc || 'plata' } : l.llc ? { llc: l.llc } : {}), alt: SUSP[l.alt || ''].y, faros: l.faros, neon: NEON[l.neon || '']?.c, aux: !!l.aux, ale: l.ale, alc: !!l.alc, fin: l.fin }; };
const lookSano = l => { if (!l || typeof l !== 'object') return null; const o = {}; for (const [k, T] of Object.entries({ ll: LLANTAS, llc: LLCOL, alt: SUSP, faros: FAROS, neon: NEON, ale: ALERON, fin: ACABADO })) if (l[k] && Object.hasOwn(T, l[k])) o[k] = l[k]; if (l.aux) o.aux = '1'; if (l.alc) o.alc = '1'; return Object.keys(o).length ? o : null; };
const lookAzar = () => lookSano({ ll: azar() < .7 && uno(Object.keys(LLANTAS)), llc: azar() < .5 && uno(['negro', 'oro', 'bronce', 'blanco']), alt: azar() < .6 && uno(['baja', 'suelo']), faros: azar() < .4 && 'xenon', neon: azar() < .45 && uno(['azul', 'verde', 'rojo', 'morado']), ale: azar() < .4 && uno(['pato', 'gt', 'labio']), alc: azar() < .5 });
const calidad = (c, p) => { const o = c.p[p]?.o; return o && COCHES[o] ? entre((COCHES[o].cv - COCHES[c.m].cv) / 260, -.3, 1) : 0; };
const REFORZABLES = ['cambio', 'frenos', 'refrigeracion'], costeRefuerzo = (c, p) => redondo(costeNueva(c, p) * .45 + potencia(c) * .8);
const aguante = (c, p) => { const z = c.p[p]; return Math.round((z?.o && COCHES[z.o] ? Math.max(COCHES[z.o].cv, COCHES[c.m].cv) : COCHES[c.m].cv) * 1.5 * (z?.ref ? 2.2 : 1)); };
const exceso = (c, p) => Math.max(0, potencia(c) / aguante(c, p) - 1), fiable = c => Math.round(100 - REFORZABLES.reduce((s, p) => s + Math.min(30, exceso(c, p) * 60), 0) - (100 - (vale(c.p.motor) ? c.p.motor.v : 0)) * .12);
const mezclado = c => !!(c.p.motor?.o && c.p.motor.o !== c.m), piezasDeOtro = c => LP.filter(p => c.p[p]?.o && c.p[p].o !== c.m).length;
const original = c => entre(1 - LP.reduce((s, p) => s + (!c.p[p] || c.p[p].mod || c.p[p].o && c.p[p].o !== c.m ? PIEZAS[p].w : 0), 0) / 100 - c.mej.length * .1 - (c.deco ? .08 : 0) - cambiosLook(c) * .04, 0, 1);
const seMuestra = c => c.anda && c.ox <= 10 && cond(c) > .7 && (COCHES[c.m].leg ? original(c) >= .9 : mezclado(c) && fiable(c) >= 80);
const famaMuestra = c => COCHES[c.m].leg ? 10 + Math.round(COCHES[c.m].v / 8000) : entre(Math.round(4 + (potencia(c) / COCHES[c.m].cv - 1) * 5 + (fiable(c) - 80) * .15), 5, 15);

/* ---------- fama ---------- */
const deGama = m => COCHES[m].g <= J.tope, faltaFama = m => GAMAS[COCHES[m].g].f - J.fama;
// La fama sube despacio: de lo que vale cada logro se cobra menos de la mitad, y siendo leyenda, un tercio
const fam = n => n > 0 ? Math.max(1, Math.round(n * (J.tope > 2 ? .33 : .45))) : n;
function daFama(n) { n = fam(n); J.fama = Math.max(0, J.fama + n); while (J.tope < 3 && J.fama >= GAMAS[J.tope + 1].f) { J.tope++; J.sube = J.tope; } return n; }
const RETOS = [
  { n: 'Primer trasplante', d: 'Haz andar un coche con el motor de otro', f: 6, e: 400, ok: () => J.coches.some(c => c.anda && mezclado(c)) },
  { n: 'El que avisa no es traidor', d: 'Gana 3 duelos por el coche', f: 10, e: 1500, ok: () => J.tot.duelos >= 3 },
  { n: 'Peso pluma', d: 'Un coche de menos de 900 kilos con más de 200 cv', f: 12, e: 2500, ok: () => J.coches.some(c => { const f = c.anda && ficha(c); return f && f.kg < 900 && f.cv > 200; }) },
  { n: 'Buen ojo', d: 'Llévate un coche en subasta por menos del 60 % de lo que vale', f: 6, e: 800, ok: () => !!J.visto.ganga },
  { n: 'David contra Goliat', d: 'Gana a La Notaria con un coche de gama baja', f: 15, e: 4000, ok: () => !!J.visto.goliat },
  { n: 'Como el primer día', d: 'Un legendario andando, sin óxido y al 90 % de originalidad', f: 15, e: 5000, ok: () => J.coches.some(c => COCHES[c.m].leg && seMuestra(c)) },
  { n: 'Todo encaja', d: 'Motor de otro coche con la fiabilidad al 95 % o más', f: 8, e: 1200, ok: () => J.coches.some(c => c.anda && mezclado(c) && fiable(c) >= 95) },
  { n: 'Frankenstein', d: 'Un coche que ande con piezas de otros en 4 sitios', f: 12, e: 2500, ok: () => J.coches.some(c => c.anda && piezasDeOtro(c) >= 4) },
  { n: 'A tu gusto', d: 'Un coche con llantas, suspensión, luces y alerón cambiados', f: 8, e: 900, ok: () => J.coches.some(c => c.look && (c.look.ll || c.look.llc) && c.look.alt && (c.look.faros || c.look.neon || c.look.aux) && c.look.ale) },
  { n: 'De portada', d: 'Gana un concurso de estética en Nacional o Leyenda', f: 12, e: 4000, ok: () => !!J.visto.portada },
  { n: 'Vitrina completa', d: 'Gana una copa de cada concurso', f: 14, e: 5000, ok: () => 'epof'.split('').every(k => J.copas[k] > 0) }
];
function miraRetos() { const i = RETOS.findIndex((r, k) => !J.retos.includes(k) && r.ok()); if (i < 0) return null; J.retos.push(i); J.din += RETOS[i].e; daFama(RETOS[i].f); return RETOS[i]; }

/* ---------- piezas sueltas ---------- */
// Motores que ya te vende la gente, según tu fama
const topeCv = () => [210, 260, 360, 999][J.tope], pedible = o => MOT(o).x ? MOT(o).cv <= topeCv() : COCHES[o].g <= J.tope, gamaMotor = o => MOT(o).x ? [210, 260, 360, 999].findIndex(t => MOT(o).cv <= t) : COCHES[o].g;
const precioEncargo = o => redondo(MOT(o).v * 1.1);
// Cada carrera, duelo o chapuza acerca los encargos. Con el almacén lleno, esperan
function llegaPedido() { let r = ''; J.pedidos.forEach(p => { if (p.f > 0) p.f--; }); for (const p of [...J.pedidos]) if (!p.f && J.piezas.length < garaje().piezas) { J.piezas.push({ t: 'motor', m: p.m, v: p.v, rota: false, vista: true }); J.pedidos.splice(J.pedidos.indexOf(p), 1); r = p.m; } return r; }
const precioEstante = z => redondo((z.t === 'motor' ? MOT(z.m).v : costeNueva({ m: z.m }, z.t)) * (.22 + z.v * .0045));
function piezaSuelta(quiere) {
  if (quiere) { const c = uno(J.coches.filter(c => !COCHES[c.m].leg)); if (c) { const l = Object.keys(MOTORES).filter(o => o !== c.m && !MOTORES[o].viejo && !COCHES[o]?.leg && encaja(c.m, o).r !== 'no' && MOT(o).cv > COCHES[c.m].cv && pedible(o)); if (l.length) return { t: 'motor', m: uno(l), v: Math.round(55 + azar() * 35), rota: false, vista: true }; } }
  if (azar() < .5) { const l = Object.keys(MOTORES).filter(o => MOT(o).x && !MOTORES[o].viejo && pedible(o)); return { t: 'motor', m: uno(l), v: Math.round(50 + azar() * 40), rota: false, vista: true }; }
  return { t: uno(['frenos', 'ruedas', 'suspension', 'ruedas']), m: uno(NORMALES.filter(m => COCHES[m].g <= J.tope + 1 && m !== 's600')), v: Math.round(60 + azar() * 35), rota: false, vista: true };
}
function renueva(todo) { if (todo || !J.estante?.length) J.estante = [piezaSuelta(1), piezaSuelta(1), piezaSuelta(0), piezaSuelta(0)]; else { const i = Math.floor(azar() * 4); J.estante[i] = piezaSuelta(azar() < .6); } }

/* ---------- subastas ---------- */
// lo: lo que pagaría respecto a lo que vale · pr: prisa · su: si se asusta con un salto fuerte
const GENTE = {
  rafa: { n: 'Rafa el Rápido', d: 'Agresivo: puja sin pensar', lo: [.85, 1.25], pr: 1.6, su: .05, salta: .35 }, puri: { n: 'Doña Puri', d: 'Prudente: se asusta si subes fuerte', lo: [.5, .82], pr: .8, su: .7 },
  nico: { n: 'Nico Llaves', d: 'Solo se vuelve loco por una marca', lo: [.5, .75], pr: 1, su: .2 }, marques: { n: 'El Marqués', d: 'Coleccionista: le sobra el dinero', lo: [.5, .8], pr: .7, su: .05 },
  trini: { n: 'Trini la Farolera', d: 'Infla el precio y se quita', lo: [.6, .95], pr: 1.8, su: .5, salta: .45 }, kike: { n: 'Kike Grúas', d: 'Tacaño: los quiere para piezas', lo: [.38, .65], pr: 1, su: .3 },
  luna: { n: 'Luna', d: 'Impredecible: según le dé', lo: [.4, 1.35], pr: 1.2, su: .2, salta: .15 }, fermin: { n: 'Fermín', d: 'Espera al último segundo', lo: [.7, 1.05], pr: .25, su: .15 }
};
const ANIMO = [['Hoy trae el bolsillo lleno', 1.14], ['Hoy viene tranquilo', 1], ['Hoy anda justo de dinero', .74], ['Hoy está de buen humor', 1.05]];
const SUBE = [1, 1.28, 1.5, 1.7], tasa = c => c.anda ? tasaB(c) : redondo(tasaB(c) * SUBE[COCHES[c.m].g], 10);
const tasaB = c => { const V = COCHES[c.m].v; return redondo(c.anda ? valor(c) * .92 : Math.max(precioDesguace(c) * 1.1, (V * (COCHES[c.m].leg ? .58 : .43) - minimoAndar(c) - 250) * .56), 10); };
function loteSubasta(m) { const caro = COCHES[m].v > 12000, r = azar(), c = nuevoCoche(m, r < .3 ? 'donante' : r < .6 ? 'incompleto' : 'parado'); if (r > .82 || COCHES[m].leg && r > .7) { LP.forEach(p => c.p[p] = { v: Math.round(45 + azar() * 35), rota: false, vista: false }); c.anda = true; c.gana = true; c.est = 'anda'; } if (COCHES[m].leg) c.ox = Math.round(25 + azar() * 45); return c; }
function sesion() {
  const de = g => NORMALES.filter(m => COCHES[m].g === g), l = [0, 1, 2].map(() => loteSubasta(uno(de(J.tope < 3 && azar() < .62 ? J.tope : Math.floor(azar() * (J.tope + 1)))))); l.splice(1 + Math.floor(azar() * 3), 0, loteSubasta(uno(de(J.tope < 3 ? Math.min(3, J.tope + (azar() < .75 ? 1 : 2)) : Math.floor(azar() * 4)))));
  const leg = J.tope >= 1 && azar() < .08 + J.sinLeg * .025; if (leg) { l[2] = loteSubasta(uno(LEGS.filter(m => COCHES[m].g <= Math.max(1, J.tope)))); J.sinLeg = 0; } else J.sinLeg++;
  const marca = COCHES[uno(l).m].m; J.sub = { l, i: 0, marca, g: barajar(Object.keys(GENTE)).slice(0, 4).map(k => [k, Math.floor(azar() * ANIMO.length)]) }; renueva(azar() < .5); return J.sub;
}
function pujadores(c) {
  const T = tasa(c), C = COCHES[c.m]; return J.sub.g.map(([k, a]) => { const G = GENTE[k]; let [x, y] = G.lo; if (k === 'nico' && C.m === J.sub.marca) [x, y] = [1.05, 1.4]; if (k === 'marques' && (C.leg || C.g >= 2)) [x, y] = [.95, 1.35]; if (k === 'kike' && c.anda) [x, y] = [.25, .45];
    return { k, max: T * (x + azar() * (y - x)) * ANIMO[a][1], pr: G.pr, su: G.su, salta: G.salta || .06, fuera: false, t: 0 }; });
}

/* ---------- duelos ---------- */
const tiempoDe = (R, h) => { let s = 0; for (let i = 0; i < 6; i++) s += simula(fichaRival(R), h).t + .18 + (1 - R.hab) * .45 + .06; return s / 6; };
const fichaRival = R => ({ ...ficha({ m: R.c, p: Object.fromEntries(LP.map(p => [p, { v: 100 }])), mej: [] }), cv: R.cv, kg: R.kg });
function retador(c) {
  const V = valor(c), yo = simula(ficha(c), 1).t + .3, k = uno(Object.keys(GENTE)), hab = .72 + azar() * .22; let l = NORMALES.filter(m => { const v = COCHES[m].v * .72; return v > V * .7 && v < V * 1.6; }); if (l.length < 3) l = [...NORMALES].sort((a, b) => Math.abs(COCHES[a].v * .72 - V) - Math.abs(COCHES[b].v * .72 - V)).slice(0, 4);
  let mejor = null; const quiere = yo * (.965 + azar() * .06); for (const m of barajar(l).slice(0, 5)) for (const q of [.72, .85, 1, 1.15, 1.3, 1.45]) { const R = { k, n: GENTE[k].n, c: m, cv: Math.round(COCHES[m].cv * q), kg: COCHES[m].kg, hab, col: uno(COCHES[m].col), mej: q > 1.3 ? ['escape', 'admision', 'turbo'] : q > 1.1 ? ['escape', 'admision'] : [] }, e = Math.abs(tiempoDe(R, hab) - quiere); if (!mejor || e < mejor.e) mejor = { ...R, e }; }
  const g = nuevoCoche(mejor.c, 'anda'); g.col = mejor.col; g.ox = Math.round(azar() * 22); g.anda = g.gana = true; g.mej = [...mejor.mej]; if (azar() < .6) g.look = lookAzar() || undefined; let v = 62; const pon = x => LP.forEach(p => g.p[p] = { v: x, rota: false, vista: true }); pon(v); while (valor(g) < V * .8 && v < 96) pon(v += 4); while (valor(g) > V * 1.3 && v > 38) pon(v -= 4); delete mejor.e; g.de = mejor.k; return { ...mejor, g };
}
// Un rival al que ya has ganado vuelve cada vez con otro coche y otro diseño, igual de rápido que el suyo
const OTROS = {}, YAUSO = {}, REVANCHA = ['Este no lo conoces.', 'Lo recogí ayer. A ver qué tal.', 'Hoy vengo con otra cosa.', 'El otro lo tengo en el taller. Por tu culpa.', 'Me lo han dejado. No lo rayes.', 'Revancha. Y con coche nuevo.', 'Llevo toda la semana preparándolo.', 'Con este no me pillas.'];
function rivalDe(i) {
  const r = RIVALES[i]; if (!J.gan.includes(i)) return r; if (OTROS[i]) return OTROS[i]; const ya = YAUSO[i] ??= [r.c], cerca = (m, a, b) => COCHES[m].cv >= r.cv * a && COCHES[m].cv <= r.cv * b, to = [...NORMALES, ...LEGS].filter(m => !!COCHES[m].x4 === !!COCHES[r.c].x4); let l = to.filter(m => cerca(m, COCHES[r.c].x4 ? .36 : .5, 1.3) && !ya.includes(m)); if (!l.length) l = to.filter(m => m !== ya.at(-1)).sort((a, b) => Math.abs(COCHES[a].cv - r.cv) - Math.abs(COCHES[b].cv - r.cv)).slice(0, 5);
  const m = uno(l), g = nuevoCoche(m, 'anda'); ya.push(m); if (ya.length > 5) ya.shift(); LP.forEach(p => g.p[p] = { v: 90, rota: false, vista: true }); g.anda = g.gana = true; g.ox = Math.round(azar() * 10); g.col = uno([...COCHES[m].col, ...PINTURAS.map(p => p[1])]); if (azar() < .75) g.look = lookAzar() || undefined; if (azar() < .4) g.deco = { t: uno(Object.keys(DECOS)), c: uno(PINTURAS.map(p => p[1]).filter(c => c !== g.col)) };
  const meta = simula(fichaRival(r), 1).t, R = { ...r, c: m, kg: COCHES[m].kg, col: g.col, g, f: REVANCHA[(i + (YAUSO.n = (YAUSO.n || 0) + 1)) % REVANCHA.length] }; let a = r.cv * .35, b = r.cv * 2.6; for (let k = 0; k < 14; k++) { R.cv = (a + b) / 2; if (simula(fichaRival(R), 1).t > meta) a = R.cv; else b = R.cv; } R.cv = Math.round(R.cv); return OTROS[i] = R;
}
const aQuien = n => n.startsWith('El ') ? 'al ' + n.slice(3) : 'a ' + n;
const famaDuelo = R => entre(3 + Math.round(valor(R.g) / 2200), 4, 20);
