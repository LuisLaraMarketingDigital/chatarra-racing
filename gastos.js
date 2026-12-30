// Gastos: cada ocho carreras o trabajos se pagan las facturas. Cuanto más tienes, más cuesta mantenerlo.
const CADA = 8, ALQ = [20, 70, 200, 550, 1300], SUELDO = { chispas: 120, mateo: 300, abu: 600 }, LUZ = [350, 1000, 2400], TRAMIMP = [[3000, 0], [20000, .01], [100000, .03], [300000, .04], [Infinity, .05]];
function impuestos(d) { let s = 0, a = 0; for (const [h, t] of TRAMIMP) { if (d > a) s += (Math.min(d, h) - a) * t; a = h; } return s; }
function facturas() {
  const cs = [...J.coches.filter(c => !c.cli), ...(J.con?.v.map(x => x.c) || [])], n = cs.length, me = Object.keys(J.mec), l = [[`Alquiler y luz: ${garaje().n.toLowerCase()}`, ALQ[J.gar]]];
  if (n) l.push([`Seguro y sellos de ${n} ${n === 1 ? 'coche' : 'coches'}`, cs.reduce((s, c) => s + valor(c), 0) * .003 * (1 + .04 * (n - 1))]); if (me.length) l.push([`Sueldos de ${me.length} ${me.length === 1 ? 'mecánico' : 'mecánicos'}`, me.reduce((s, k) => s + SUELDO[k], 0)]);
  if (J.con) l.push([`Local: ${LOCAL[J.con.n].n.toLowerCase()}`, LUZ[J.con.n]]); const im = impuestos(J.din); if (im >= 1) l.push([`Impuestos por tener ${eur(J.din)}`, im]); return l.map(([t, v]) => [t, Math.max(1, Math.round(v))]);
}
const sumaF = () => facturas().reduce((s, x) => s + x[1], 0);
// Nunca se lleva más del 60 % de lo que tienes: lo que falte queda pendiente para la siguiente, sin acumularse sin fin
function cobraGastos() {
  if (!J.gan.length || ++J.sem < CADA) return ''; J.sem = 0; const t = sumaF(), d = t + J.deu, p = Math.min(d, Math.floor(Math.max(0, J.din) * .6)); J.din -= p; J.deu = Math.min(t, d - p); return `Facturas pagadas: ${eur(p)}${J.deu ? `, y quedan ${eur(J.deu)} pendientes` : ''}`;
}
const faltanF = () => CADA - J.sem, textoF = () => { const n = faltanF(); return n === 1 ? 'en el próximo trabajo' : `dentro de ${n} trabajos`; };
const mGastos = () => abre(`${cab('Facturas', `Se pagan ${textoF()}. Cuenta cada carrera, prueba o encargo`)}<div class="cu"><div class="tab en">${facturas().map(([t, v]) => `<div><span>${t}</span><b>${eur(v)}</b></div>`).join('')}${J.deu ? `<div><span>Pendiente de la vez anterior</span><b>${eur(J.deu)}</b></div>` : ''}<div class="or"><span>Total si se pagara ahora</span><b>${eur(sumaF() + J.deu)}</b></div></div><div class="s">El dinero parado es lo que más paga. Invertido en coches, garaje o gente cuesta mucho menos. Si no te llega, se queda pendiente: nadie te quita un coche.</div></div>`);
const mNov12 = () => { J.visto.v12 = 1; guardar(); abre(`<div class="h">Nueva temporada, nuevas facturas</div><div class="cu" style="font-size:16px;gap:9px"><div><b class="or">Campeonatos sin fin.</b> Los rivales cambian de coche en cada edición. Si repites uno ganado, hay otro coche de premio, otro orden de pruebas y rivales algo mejores.</div><div><b class="or">Facturas.</b> Cada ${CADA} carreras o trabajos pagas alquiler, seguros, sueldos e impuestos. Cuanto más tienes, más pagas. El detalle está en Negocio.</div><div>La tuya sería ahora de <b class="or">${eur(sumaF())}</b>.</div></div><div class="fila" style="justify-content:flex-end"><button class="pri" data-a="cierra">Vale</button></div>`); };
ACC.gastos = mGastos;
