// Carreras con curvas: subida de montaña, circuito con lluvia y derrape. Trazados, física, rivales y pantallas.
const DS = 2, RUTAS = {
  s: { n: 'Subida', c: 'la subida', d: 'Solo contra el reloj, cuesta arriba y entre curvas', cu: ['Potencia', 'Suspensión y ruedas', 'Frenos'], aw: 1, an: 4.1 },
  c: { n: 'Circuito', c: 'el circuito', d: 'Dos vueltas con lluvia contra tres rivales', cu: ['Ruedas', 'Frenos', 'Suspensión'], aw: .86, an: 5.4, vu: 2 },
  d: { n: 'Derrape', c: 'el derrape', d: 'De lado y con humo. Gana quien más puntos hace', cu: ['Potencia y peso', 'Suspensión', 'Mejor tracción trasera'], aw: .9, an: 6 }
};
Object.assign(CONC, { s: { n: 'Subida', c: 'de subida' }, c: { n: 'Circuito', c: 'de circuito' }, d: { n: 'Derrape', c: 'de derrape' } });
// Tramos abiertos: [metros, grados (más, a la izquierda), pendiente en %]
const TRAMOS = {
  s: [[[110, 0, 3], [70, 48, 7], [60, 0, 8], [55, -62, 8], [95, 0, 9], [46, 125, 8], [70, 0, 9], [44, -118, 8], [85, 8, 9], [60, -55, 7], [55, 60, 7], [120, -6, 8], [48, 135, 8], [65, 0, 9], [70, -70, 8], [95, 14, 7], [52, -95, 8], [110, 0, 5], [40, 0, 1]],
    [[95, 0, 4], [60, -44, 8], [48, 70, 8], [105, 0, 9], [44, -130, 8], [60, 0, 9], [46, 122, 8], [120, -10, 8], [60, 66, 7], [58, -72, 7], [80, 0, 9], [70, 40, 8], [48, -128, 8], [130, 0, 7], [55, 85, 8], [60, -40, 7], [120, 0, 5], [40, 0, 1]]],
  d: [[[70, 0, 0], [62, 95, 0], [26, 0, 0], [66, -115, 0], [24, 0, 0], [60, 90, 0], [58, -90, 0], [30, 0, 0], [84, 150, 0], [28, 0, 0], [62, -100, 0], [50, 0, 0]], [[70, 0, 0], [58, -85, 0], [56, 88, 0], [28, 0, 0], [86, -155, 0], [26, 0, 0], [60, 95, 0], [30, 0, 0], [62, -90, 0], [70, 120, 0], [50, 0, 0]]]
};
// Circuitos cerrados: puntos por los que pasa, en metros
const VUELTAS = [[[0, 0], [90, 0], [175, -4], [222, -38], [212, -84], [160, -98], [128, -72], [92, -66], [66, -98], [72, -146], [28, -176], [-34, -160], [-52, -112], [-34, -70], [-76, -44], [-72, -8]], [[0, 0], [80, 0], [150, 2], [196, -22], [204, -70], [168, -92], [176, -138], [140, -172], [88, -152], [70, -108], [28, -92], [-14, -116], [-62, -98], [-78, -46], [-52, -8]]];
const TRAZ = {};
function trazado(t, v) {
  const kk = t + v; if (TRAZ[kk]) return TRAZ[kk]; const esp = v % 4 > 1 ? -1 : 1, q = v % 2; let k = [], p = [], x = [], y = [], z = [], h = [], cerr = t === 'c', N;
  const suave = (a, r) => { const n = a.length; return a.map((_, i) => { let s = 0; for (let j = -r; j <= r; j++) s += a[cerr ? (i + j + n) % n : entre(i + j, 0, n - 1)]; return s / (2 * r + 1); }); };
  if (!cerr) { for (const [m, g, pe] of TRAMOS[t][q]) { const n = Math.round(m / DS); for (let i = 0; i < n; i++) { k.push(g * esp * Math.PI / 180 / m); p.push(pe / 100); } } k = suave(suave(k, 4), 3); p = suave(p, 12); N = k.length; let X = 0, Y = 0, Z = 0, H = 0; for (let i = 0; i < N; i++) { x.push(X); y.push(Y); z.push(Z); h.push(H); H += k[i] * DS; X += Math.cos(H) * DS; Z -= Math.sin(H) * DS; Y += p[i] * DS; } }
  else { const P = VUELTAS[q].map(([a, b]) => [a, b * esp]), n = P.length, f = []; for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(j => P[(i + j + n) % n]); for (let u = 0; u < 60; u++) { const w = u / 60; f.push([0, 1].map(e => .5 * (2 * b[e] + (c[e] - a[e]) * w + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * w * w + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * w ** 3))); } } let a = f, ac = [0]; for (let i = 1; i <= a.length; i++) ac.push(ac[i - 1] + Math.hypot(a[i % a.length][0] - a[i - 1][0], a[i % a.length][1] - a[i - 1][1])); N = Math.round(ac.at(-1) / DS); const paso = ac.at(-1) / N; let j = 0; for (let i = 0; i < N; i++) { const s = i * paso; while (ac[j + 1] < s) j++; const w = (s - ac[j]) / (ac[j + 1] - ac[j]), A = a[j % a.length], B = a[(j + 1) % a.length]; x.push(A[0] + (B[0] - A[0]) * w); z.push(A[1] + (B[1] - A[1]) * w); }
    x = suave(x, 5); z = suave(z, 5); for (let i = 0; i < N; i++) h.push(Math.atan2(-(z[(i + 1) % N] - z[(i - 1 + N) % N]), x[(i + 1) % N] - x[(i - 1 + N) % N])); for (let i = 0; i < N; i++) { let d = h[(i + 1) % N] - h[(i - 1 + N) % N]; d = Math.atan2(Math.sin(d), Math.cos(d)); k.push(d / (2 * DS)); p.push(0); y.push(0); } k = suave(k, 3); }
  // curvas: dónde empiezan, dónde acaban y cómo de cerradas son
  const cu = []; let c = null; for (let i = 0; i < N; i++) { const a = Math.abs(k[i]) > .0085, s = Math.sign(k[i]); if (a && c && c.d === s) { c.b = i; c.k = Math.max(c.k, Math.abs(k[i])); } else if (a) { c = { a: i, b: i, d: s, k: Math.abs(k[i]) }; cu.push(c); } else c = null; } const T = { t, v, N, L: N * DS, cerr, x, y, z, h, k, p, cu: cu.filter(c => c.b - c.a > 5), vu: RUTAS[t].vu || 1 }; T.meta = cerr ? T.L * T.vu : T.L - 34; return TRAZ[kk] = T;
}
const enT = (T, a, s) => { let i = s / DS; if (T.cerr) i = (i % T.N + T.N) % T.N; else i = entre(i, 0, T.N - 1.001); const j = Math.floor(i), u = i - j, A = a[j], B = a[(j + 1) % T.N]; return A + (B - A) * u; };
const rumbo = (T, s) => { let i = s / DS; if (T.cerr) i = (i % T.N + T.N) % T.N; else i = entre(i, 0, T.N - 1.001); const j = Math.floor(i), u = i - j, A = T.h[j]; let d = T.h[(j + 1) % T.N] - A; d = Math.atan2(Math.sin(d), Math.cos(d)); return A + d * u; };
const traseros = new Set('s600 s124 mx5 m3 m190 m5 m2 supra esca l1400 strat s2000 rx7 sierra e46 fordt v832 topo cv4 s1430 r5t t2000 pega hisp proto'.split(' ')), trac = c => COCHES[c.m].x4 ? 'total' : traseros.has(c.m) ? 'trasera' : 'delantera';

/* ---------- física ---------- */
const agarre = (f, aw) => (f.mu * 1.06 + .10) * aw, limite = (f, aw, k) => Math.abs(k) < .002 ? 99 : Math.sqrt(agarre(f, aw) * 9.8 / Math.abs(k));
const enRuta = (f, T) => ({ ...motorDe(f), n: 0, T, aw: RUTAS[T.t].aw, fuera: 0, ex: 0, cur: null, cl: 0, gas: 0, fre: 0, mx: 0 });
// ¿Hay que frenar ya para llegar bien a lo que viene?
function tocaFrenar(s, m = 1) { const { f, T, aw } = s, a = 9.8 * f.fr * aw * .92 + 9.8 * enT(T, T.p, s.x), H = Math.min(150, s.v * s.v / (2 * a) + 14); for (let d = 0; d < H; d += 3) { const l = limite(f, aw, enT(T, T.k, s.x + d)) * m; if (s.v * s.v > l * l + 2 * a * d) return true; } return false; }
function rueda(s, dt, gas, fre, reb = 0) {
  const { f, T, aw } = s, k = enT(T, T.k, s.x), lim = limite(f, aw, k), ex = s.v / lim; s.t += dt; s.ex = ex; s.lim = lim; s.gas = gas; s.fre = fre; if (s.fuera > 0) { s.fuera -= dt; gas = s.v < 9; }
  while (s.g > 0 && s.v < s.topes[s.g - 1] * .74) s.g--; if (s.v / s.topes[s.g] > .945 && s.g < f.mar - 1 && s.sin <= 0) { s.g++; s.sin = f.caja * .55; s.pum = 1; } s.r = Math.max(s.v / s.topes[s.g], gas && s.v < 9 ? .45 : .16); if (s.sin > 0) s.sin -= dt; if (s.plus > 0) s.plus -= dt;
  let F = -.5 * 1.2 * .78 * s.v * s.v * (1 - reb * .35) - f.kg * .13; if (gas && s.sin <= 0) F += Math.min(s.W * curva(s.r) * (s.plus > 0 ? 1.12 : 1) / Math.max(s.v, 2.5), f.mu * aw * f.kg * 9.8 * (f.x4 ? .88 : .62) * Math.sqrt(Math.max(.12, 1 - ex * ex * .85))); let a = F / (f.kg + 75) - 9.8 * enT(T, T.p, s.x); if (!gas) a -= .5; if (fre) a -= 9.8 * f.fr * aw * .92;
  if (ex > 1) a -= (ex - 1) * s.v * 1.5; if (s.fuera > 0) a -= s.v > 9 ? 13 : 0; s.v = Math.max(0, s.v + a * dt); s.x += s.v * dt;
  // de lado a lado: por dentro en la curva; si te pasas, te vas hacia fuera
  const kk = enT(T, T.k, s.x + s.v * .35), an = RUTAS[T.t].an, ob = entre(-Math.sign(kk) * Math.min(an * .42, Math.abs(kk) * 95) + (s.lado || 0), -an * .62, an * .62); if (ex > 1.02 && s.fuera <= 0) s.n += Math.sign(k) * (ex - 1) * s.v * .85 * dt; else s.n += (ob - s.n) * Math.min(1, dt * (s.fuera > 0 ? .9 : 1.7));
  if (Math.abs(s.n) > an + .5 && s.fuera <= 0) { s.fuera = 1.15; s.sal = 1; s.salidas = (s.salidas || 0) + 1; } s.n = entre(s.n, -an - 2.4, an + 2.4);
  // cuánto has apurado cada curva
  const i = T.cerr ? Math.floor(s.x / DS) % T.N : Math.floor(s.x / DS), c = T.cu.find(c => i >= c.a && i <= c.b); if (c) { if (s.cur !== c) { s.cur = c; s.mx = 0; s.mal = 0; } s.mx = Math.max(s.mx, ex); if (s.fuera > 0) s.mal = 1; } else if (s.cur) { s.res = s.mal ? 'fuera' : s.mx > 1.06 ? 'pasado' : s.mx > .925 ? 'clavada' : s.mx > .8 ? 'bien' : 'lento'; s.cur = null; if (s.res === 'clavada') { s.plus = 1.1; s.cl++; } }
  return s;
}
// Un piloto de la máquina: cuanto más hábil, más cerca del límite
function pilota(s, dt, h) { const c = Math.floor(s.x / 90); if (s.tr !== c) { s.tr = c; s.ma = .80 + h * .17 + (azar() - .5) * (1 - h) * .16; } const fr = tocaFrenar(s, s.ma); rueda(s, dt, !fr && s.ex < s.ma + .02, fr); }
function cronoRuta(f, T, h) { const s = enRuta(f, T), pa = []; while (s.x < T.meta && s.t < 240) { pilota(s, .03, h); const i = Math.floor(s.x / 20); while (pa.length <= i) pa.push(s.t); } return { t: s.t, pa }; }

/* ---------- rivales ---------- */
const NIV = [{ q: .108, v: 64, h: .32 }, { q: .158, v: 76, h: .52 }, { q: .212, v: 87, h: .70 }, { q: .265, v: 95, h: .86 }]; // q: caballos por kilo
function cocheRival(z, t, usados, m0) {
  const Z = NIV[z], l = NORMALES.filter(m => COCHES[m].g === Math.min(3, z) && !usados.includes(m) && (t !== 'd' || !COCHES[m].x4 && azar() < (traseros.has(m) ? 1 : .35))), m = m0 || uno(l.length ? l : NORMALES.filter(m => COCHES[m].g === z)), c = nuevoCoche(m, 'anda'); LP.forEach(p => c.p[p] = { v: Math.round(Z.v + (azar() - .5) * 8), rota: false, vista: true }); c.anda = c.gana = true; c.ox = Math.round(azar() * [22, 10, 4, 0][z]);
  if (azar() < .7) c.look = lookAzar() || undefined; if (azar() < .3) c.deco = { t: uno(Object.keys(DECOS)), c: uno(PINTURAS)[1] }; if (z > 1) c.mej = ['escape', 'gomas'].slice(0, z - 1); return c;
}
const fichaCon = (c, z) => { const f = ficha(c); return { ...f, cv: Math.round(f.kg * NIV[z].q * (.94 + azar() * .12)) }; };
const PDER = [3800, 5600, 7800, 10000];
const cuerpoD = (c, f) => { const v = p => vale(c.p[p]) ? c.p[p].v / 100 : 0, pp = f.cv / f.kg * 1000; return { fu: entre(.72 + pp / 520, .74, 1.32) * ({ trasera: 1.16, total: 1.0, delantera: .86 }[trac(c)]), z: [27, 27 + 11 + 7 * v('suspension') + ({ suelo: 3, baja: 2 }[c.look?.alt] || 0) + 5 * v('ruedas')], }; };

/* ---------- elegir ---------- */
let RU = null, RZ = null;
const planta = (T, w = 150, h = 92) => { const a = Math.min(...T.x), b = Math.max(...T.x), c = Math.min(...T.z), d = Math.max(...T.z), e = Math.min((w - 14) / (b - a), (h - 14) / (d - c)), ox = (w - (b - a) * e) / 2, oy = (h - (d - c) * e) / 2, P = i => [((T.x[i] - a) * e + ox).toFixed(1), ((T.z[i] - c) * e + oy).toFixed(1)]; return { P, d: T.x.map((_, i) => i % 3 ? '' : (i ? 'L' : 'M') + P(i).join(' ')).join('') + (T.cerr ? 'Z' : '') }; };
const svgPlanta = (T, w, h) => { const p = planta(T, w, h), m = p.P(0), f = p.P(T.cerr ? 0 : T.N - 1); return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:100%" aria-hidden="true"><path d="${p.d}" fill="none" stroke="#0a0807" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="${p.d}" fill="none" stroke="#efe7d9" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${m[0]}" cy="${m[1]}" r="5.500" fill="#5fd46d"/>${T.cerr ? '' : `<circle cx="${f[0]}" cy="${f[1]}" r="5.500" fill="#f2a33a"/>`}</svg>`; };
const trazaDe = (t, z) => trazado(t, (z + J.tot.rutas) % 4);
function vRutas() {
  const A = J.coches.filter(mio), c = coche(); if (!A.length) return ir('garaje'); if (!c || !mio(c)) J.sel = J.coches.indexOf(A[0]); const y = coche(), f = ficha(y); RZ = Math.min(RZ ?? J.tope, J.tope); const Z = ZONAS[RZ];
  $('#esc').innerHTML = `${fondo('duelo', ',linear-gradient(#0a0908a0,#0a0908b0)')}<div class="ti"><div class="h">Carreras con curvas</div><div class="s">${nombre(y)}, ${f.cv} cv, tracción ${trac(y)}</div></div><div class="td fila" style="gap:5px">${ZONAS.map((z, i) => `<button data-a="rzona" data-v="${i}" class="${i === RZ ? 'pri' : ''}" style="min-height:44px;padding:0 11px;font-size:16px" ${i > J.tope ? 'disabled' : ''}>${z.n}</button>`).join('')}</div>
<div class="tres ru">${Object.entries(RUTAS).map(([t, R]) => `<div class="ficha"><div class="im" style="background:#0d0a0899;border-radius:6px">${svgPlanta(trazaDe(t, RZ), 190, 96)}</div><b style="font-size:19px">${R.n}${t === 'c' ? ' con lluvia' : ''}${yaCopa(y, t, RZ) ? ' <span class="or">🏆</span>' : ''}</b><span style="font-size:14px;color:var(--te)">${R.d}</span><span>Cuenta: ${R.cu.join(', ').toLowerCase()}</span><button class="pri" data-a="rcorre" data-v="${t}" ${J.din < Z.en ? 'disabled' : ''}>${yaCopa(y, t, RZ) ? 'Repetir' : 'Correr'}</button></div>`).join('')}</div>
<div class="pie"><div class="fila"><button data-a="ir" data-v="garaje">Garaje</button>${A.length > 1 ? '<button data-a="rotro">Otro coche</button>' : ''}</div><div class="s" style="text-align:right">Entrada ${eur(Z.en)}. Primero, <b class="or">${eur(redondo(Z.p * 1.15))}</b><br>Quien gana se lleva también la copa</div></div>`;
}
const COMO = {
  s: [['Gas', 'mantenlo pulsado. Las marchas entran solas.'], ['Freno', 'púlsalo cuando se ilumine, antes de cada curva.'], ['La barra', 'si llega al rojo, te sales. Cuanto más cerca sin tocarlo, mejor: curva clavada y empujón de salida.']],
  c: [['Gas y freno', 'mantén el gas y frena cuando se ilumine el freno.'], ['Lluvia', 'agarra menos y se frena antes.'], ['Rebufo', 'detrás de otro coche corres más. El adelantamiento lo hace tu piloto.']],
  d: [['Derrapa', 'mantenlo en las curvas para cruzar el coche y suéltalo para enderezarlo.'], ['La aguja', 'tenla en lo verde con toques cortos. Si se pasa, trompo.'], ['En la recta', 'suelta. Cada curva seguida sube el multiplicador.']]
};
const explicaR = (t, a) => { if (J.visto['r' + t]) return false; J.visto['r' + t] = 1; abre(`<div class="h">${RUTAS[t].n}</div><div style="font-size:17px;display:flex;flex-direction:column;gap:8px">${COMO[t].map(([a, b]) => `<div><b class="or">${a}:</b> ${b}</div>`).join('')}</div><div class="fila" style="justify-content:flex-end"><button class="pri" data-a="${a}" data-v="${t}">Entendido</button></div>`, 1); return true; };

/* ---------- correr ---------- */
let r3 = null;
function vRuta() {
  const O = CO, t = O.t, c = O.pasos.at(-1).c, f = ficha(c), T = O.T, R = RUTAS[t], der = t === 'd', riv = O.pasos.slice(0, -1), s = enRuta(f, T); parar(); r3 = null; const p3 = hay3();
  $('#esc').innerHTML = `<div class="f d2" style="background:#0b0d12"></div>${p3 ? '<div class="f v3c" data-v3c="1"></div>' : ''}<canvas id="r2" class="f" ${p3 ? 'hidden' : ''}></canvas><div class="f" style="pointer-events:none;background:linear-gradient(#000b,#0000 26%,#0000 72%,#000a)"></div>
<div class="ti"><div class="pe">${ZONAS[O.z].n}, ${R.n.toLowerCase()}${O.cam ? ', campeonato' : ''}</div><div class="nu or" id="rt" style="font-size:32px"></div><div id="rd" style="font-size:16px;font-weight:700"></div></div><div class="td" style="width:128px;height:84px;top:8px;opacity:.95" id="rm">${svgPlanta(T, 128, 84).replace('</svg>', '<g id="rp"></g></svg>')}</div>
<div id="voz" style="top:66px"></div><div id="rc" class="rcu"></div><div class="rve"><div class="nu" id="rk" style="font-size:38px"></div><div class="pe" id="rg"></div><div class="bar ${der ? 'd' : ''}"><i id="rb"></i>${der ? '<u id="rz"></u>' : ''}</div></div>
${der ? '' : '<button id="bf" class="peda" style="left:var(--li)">Freno</button>'}<button id="bg" class="peda gas" style="right:var(--ld)">${der ? 'Derrapa' : 'Gas'}</button>`;
  const el = Object.fromEntries(['rt', 'rd', 'rp', 'rc', 'rk', 'rg', 'rb', 'rz', 'bf', 'bg', 'r2'].map(k => [k, $('#' + k)])), K = { g: false, f: false }; let fase = 'sal', rel = -3.2, n0 = 4, fin = 0, tm = 0, av = 0;
  const pon = (e, k) => { if (!e) return; e.onpointerdown = q => { q.preventDefault(); try { e.setPointerCapture(q.pointerId); } catch { } K[k] = true; e.classList.add('on'); }; e.onpointerup = e.onpointercancel = e.onlostpointercapture = () => { K[k] = false; e.classList.remove('on'); }; }; pon(el.bg, 'g'); pon(el.bf, 'f');
  const te = e => { const a = e.type === 'keydown', k = ['ArrowUp', ' ', 'w'].includes(e.key) ? 'g' : ['ArrowDown', 'Shift', 's'].includes(e.key) ? 'f' : ''; if (k) { K[k] = a; e.preventDefault(); } }; addEventListener('keydown', te); addEventListener('keyup', te); alParar(() => { removeEventListener('keydown', te); removeEventListener('keyup', te); motorOff(); ambienteOff(); });
  // parrilla: en circuito sales el último
  const G = t === 'c' ? riv.map((p, i) => { const q = enRuta(p.f, T); q.x = 30 - i * 9; q.n = i % 2 ? 2 : -2; q.h = p.h; q.p = p; return q; }) : []; if (t === 'c') { s.x = 3; s.n = -2; } else if (t === 's') s.x = 14; if (T.cerr) { s.x0 = s.x; }
  const D = der ? { c: cuerpoD(c, f), a: 0, pu: 0, mu: 1, tr: 0, ult: null, col: 0, rot: 0, enz: 0, lado: 1 } : null; if (der) { s.x = 14; if (el.rz) { el.rz.style.left = D.c.z[0] / 70 * 100 + '%'; el.rz.style.width = (D.c.z[1] - D.c.z[0]) / 70 * 100 + '%'; } }
  if (p3) { $('#esc').classList.remove('con3d'); V3.ruta($('[data-v3c]'), [d3(c), ...G.map(q => d3(q.p.c))], T, { t }).then(x => { r3 = x; }).catch(e => { console.warn('3D', e); el.r2.hidden = false; }); } motorOn(c); ambiente3(t === 'c');
  const lider = t === 's' ? riv.reduce((a, b) => a.cr.t < b.cr.t ? a : b) : null, seg = x => x >= 60 ? Math.floor(x / 60) + ':' + (x % 60).toFixed(1).replace('.', ',').padStart(4, '0') : x.toFixed(1).replace('.', ',');
  const pos = () => 1 + G.filter(q => (q.fin && (!s.fin || q.fin < s.fin)) || !s.fin && !q.fin && q.x > s.x).length;
  MJ = { tipo: 'ruta', t, s, K, D, G, get fase() { return fase; } };
  bucle(dt => {
    tm += dt; if (msgR > 0 && (msgR -= dt) <= 0) voz(''); if (fase === 'sal') { rel += dt; const n = Math.ceil(-rel); if (n !== n0 && n > 0 && n < 4) { n0 = n; dice3(n, 'or', .9); SON.luz(); } if (rel >= 0) { fase = 'corre'; SON.verde(); dice3('¡Ya!', 've', .8); s.t = 0; } motorR(.28 + Math.sin(tm * 8) * .12 * (K.g ? 2 : 1), .4); }
    else if (fase === 'corre') {
      if (der) derrapa(dt); else {
        let reb = 0; s.lado = 0; for (const q of G) { const d = q.x - s.x; if (d > 2 && d < 17 && Math.abs(q.n - s.n) < 1.5) reb = 1; if (d > -5 && d < 13) s.lado = q.n > 0 ? -2.5 : 2.5; } s.lad ??= 0; s.lad += (s.lado - s.lad) * Math.min(1, dt * 2); s.lado = s.lad; if (reb && s.v > 20 && !s.reb) dice3('Rebufo', 'or', .7); s.reb = reb;
        for (let k = 0; k < 2; k++) { rueda(s, dt / 2, K.g && !K.f, K.f, reb); G.forEach((q, i) => { if (!q.fin) { const o = G.find(w => w !== q && w.x > q.x && w.x - q.x < 9); q.lado = o ? o.n > 0 ? -2 : 2 : 0; pilota(q, dt / 2, q.h); if (q.x >= T.meta) q.fin = s.t; } else { q.v = Math.max(9, q.v - 5 * dt); q.x += q.v * dt / 2; } }); }
        if (s.sal) { s.sal = 0; dice3('¡Fuera!', 'ro', 1); SON.mal(); ruido(.7, 380, .5, 0, 'lowpass'); } if (s.res) { const m = { clavada: ['¡Clavada!', 've'], pasado: ['Muy rápido', 'or'], lento: ['Podías ir más rápido', ''] }[s.res]; if (m) dice3(m[0], m[1], .9); if (s.res === 'clavada') SON.bien(); s.res = ''; }
      }
      if (s.x >= T.meta) { fase = 'fin'; s.fin = s.t; for (const q of G) if (!q.fin) { const u = { ...q }; let k = 0; while (u.x < T.meta && k++ < 4000) pilota(u, .03, u.h); q.fin = s.t + k * .03; } if (t === 'c') dice3(pos() === 1 ? '¡Primero!' : pos() + 'º', pos() === 1 ? 've' : 'or', 3); else if (t === 's') { const m = s.t < lider.cr.t; dice3(seg(s.t) + ' s', m ? 've' : 'or', 3); } else dice3(Math.round(D.pu) + ' puntos', 've', 3); SON.bien(); }
    } else { fin += dt; s.v = Math.max(4, s.v - 7 * dt); if (T.cerr || s.x < T.L - 6) s.x += s.v * dt; if (D) D.a *= .95; G.forEach(q => { q.v = Math.max(6, q.v - 5 * dt); q.x += q.v * dt; }); if (fin > 2.1) { parar(); return finRuta(s, G, D); } }
    if (s.pum) { s.pum = 0; SON.marcha(); } const cor = fase === 'corre'; if (cor) motorR(der ? .5 + Math.min(.45, D.a / 90) + Math.sin(tm * 30) * .02 * (D.a > 5) : s.r, der ? 1 : s.sin > 0 ? .1 : K.g && !K.f ? 1 : .15); else if (fin) motorR(.3, .1); const chi = der ? entre((D.a - 6) / 26, 0, 1) : cor ? Math.max(entre((s.ex - .88) * 4, 0, 1), K.f && s.v > 12 ? .28 : 0) * (s.fuera > 0 ? 0 : 1) : 0; rueda3(chi, s.v);
    if (r3 && !hay3()) { r3 = null; el.r2.hidden = false; } const e = { s: s.x, n: s.n, v: s.v, ang: der ? D.a * D.lado + D.rot : 0, dt, fre: K.f && !der, gas: K.g, fuera: s.fuera > 0, chi, hu: der ? entre((D.a - 8) / 22, 0, 1) : chi > .7 && t !== 'c' ? .3 : 0, fase, G }; if (r3) r3.paso(e); else if (!el.r2.hidden) plano2(el.r2, T, s, G, e);
    // marcador
    if ((av -= dt) > 0) return; av = .05; el.rk.textContent = Math.round(s.v * 3.6) + ' km/h'; el.rg.textContent = der ? `Multiplicador x${D.mu}` : `Marcha ${s.g + 1}`; const P = planta.c?.T === T ? planta.c : (planta.c = { T, ...planta(T, 128, 84) }), pt = (x, col, r) => { const q = P.P(T.cerr ? (Math.floor(x / DS) % T.N + T.N) % T.N : entre(Math.floor(x / DS), 0, T.N - 1)); return `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="${col}" stroke="#000" stroke-width="1.500"/>`; }; el.rp.innerHTML = G.map(q => pt(q.x, '#d23c1f', 4)).join('') + pt(s.x, '#f2a33a', 5.5);
    if (der) { el.rt.textContent = Math.round(D.pu).toLocaleString('es-ES', { useGrouping: 'always' }); const m = Math.max(...riv.map(p => p.pt)); el.rd.textContent = `El mejor: ${m.toLocaleString('es-ES', { useGrouping: 'always' })}`; el.rb.style.left = Math.min(100, D.a / 70 * 100) + '%'; el.bg.classList.toggle('luz', !!D.en && D.a < D.c.z[0] - 4 && !D.tr); }
    else { const fr = cor && tocaFrenar(s, .985); el.bf.classList.toggle('luz', fr && !K.f); el.rb.style.width = Math.min(100, Math.max(0, s.ex || 0) / 1.12 * 100) + '%'; el.rb.style.background = s.ex > 1.02 ? '#d23c1f' : s.ex > .925 ? '#5fd46d' : '#f2a33a'; if (t === 's') { el.rt.textContent = seg(Math.max(0, fase === 'sal' ? 0 : s.fin || s.t)); const i = Math.floor(s.x / 20), d = cor && i > 1 && lider.cr.pa[i] ? s.t - lider.cr.pa[i] : null; el.rd.innerHTML = d === null ? `A batir: ${seg(lider.cr.t)}, ${lider.q}` : `<span class="${d < 0 ? 've' : 'ro'}">${d < 0 ? '−' : '+'}${Math.abs(d).toFixed(1).replace('.', ',')} s</span> sobre ${lider.q}`; } else { el.rt.textContent = `${pos()}º de ${G.length + 1}`; el.rd.textContent = `Vuelta ${Math.min(T.vu, Math.floor(s.x / T.L) + 1)} de ${T.vu}`; } }
    const i = s.x / DS, xs = T.cu.map(c => { let d = c.a - (T.cerr ? i % T.N : i); if (T.cerr && d < -4) d += T.N; return [d * DS, c]; }).filter(x => x[0] > -8 && x[0] < 130).sort((a, b) => a[0] - b[0])[0]; const h = xs && fase !== 'fin' ? `${flecha(xs[1])}<span>${xs[0] > 4 ? Math.round(xs[0] / 5) * 5 + ' m' : 'Ahora'}${der ? '' : `<br><b>${Math.round(limite(f, s.aw, xs[1].k) * 3.6 / 5) * 5} km/h</b>`}</span>` : ''; if (el.rc.dataset.h !== h) { el.rc.dataset.h = h; el.rc.innerHTML = h; }
  });
  // De lado: el ángulo crece solo cuanto más cruzado vas, así que hay que ir a toques
  function derrapa(dt) {
    const k = enT(T, T.k, s.x), c = T.cu.find(c => s.x / DS >= c.a - 5 && s.x / DS <= c.b - 1), z = D.c.z; D.en = !!c; if (c && c.d !== D.lado && D.a < 10) D.lado = c.d; D.lado ||= 1; s.t += dt;
    if (D.tr > 0) { D.tr -= dt; D.rot += D.lado * dt * 360 / 1.25; s.v = Math.max(3, s.v - 16 * dt); D.a = Math.max(0, D.a - 60 * dt); if (D.tr <= 0) { D.rot = 0; D.a = 0; } } else {
      const ob = 17.5 - D.a * .055; s.v += entre(ob - s.v, -7, 6.5) * dt; if (K.g && (c || D.a > 4)) D.a += (27 + D.a * .75) * D.c.fu ** .35 * dt; else D.a -= (30 + D.a * .55) * dt; if (!c && D.a > 0 && K.g) D.enz += dt; else D.enz = 0; D.a = Math.max(0, D.a);
      const ver = D.a >= z[0] && D.a <= z[1]; if (c && D.a > 9) D.pu += D.a * s.v * dt * D.c.fu * (ver ? .36 : .13) * D.mu; if (ver && c) { D.col += dt; if (D.ult !== c && D.col > .7) { if (D.ult) D.mu = Math.min(4, D.mu + 1); D.ult = c; D.col = 0; dice3(D.mu > 1 ? `¡Enlazada! x${D.mu}` : '¡Bien cruzado!', 've', .9); SON.bien(); } }
      if (c !== D.cu) { if (D.cu && D.ult !== D.cu && D.mu > 1) { D.mu = 1; dice3('Se corta la racha', '', .8); } if (D.cu) D.col = 0; D.cu = c; } if (D.a > 62 || D.enz > .75 && D.a > 24) { D.tr = 1.25; D.mu = 1; D.ult = null; D.enz = 0; dice3('¡Trompo!', 'ro', 1.1); SON.mal(); }
    }
    s.x += s.v * dt; const an = RUTAS.d.an; s.n += (Math.sign(k) * Math.min(an * .5, D.a * .055) * (c ? 1 : .4) - s.n) * Math.min(1, dt * 1.6); s.r = .6;
  }
}
let msgR = 0; const dice3 = (t, c = '', s = 1) => { voz(t, c); msgR = s; };
const flecha = c => { const r = c.k > .034 ? 2 : c.k > .02 ? 1 : 0, s = c.d > 0 ? 1 : -1; return `<svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true"><g transform="${s < 0 ? 'translate(46 0) scale(-1 1)' : ''}"><path d="${['M30 41V28C30 20 24 16 17 10', 'M32 41V24C32 17 27 14 13 14', 'M34 41V18C34 6 16 6 16 18V27'][r]}" fill="none" stroke="#1a120a" stroke-width="7" stroke-linecap="round"/><path d="${['M12 19L14 7L26 9Z', 'M16 5L4 14L16 23Z', 'M7 25L16 36L25 25Z'][r]}" fill="#1a120a"/></g></svg>`; };
// Sin 3D: la carrera vista desde arriba
function plano2(cv, T, s, G, e) {
  const b = cv.getBoundingClientRect(), w = cv.width = Math.round(b.width), h = cv.height = Math.round(b.height), x = cv.getContext('2d'), E = h / 62, P = (q, n) => { const H = rumbo(T, q); return [enT(T, T.x, q) + Math.sin(H) * n, enT(T, T.z, q) + Math.cos(H) * n]; }, H = rumbo(T, s.x + 6), [cx, cz] = P(s.x, 0); x.fillStyle = T.t === 's' ? '#1d2418' : '#15191c'; x.fillRect(0, 0, w, h); x.translate(w / 2, h * .70); x.scale(E, E); x.rotate(H - Math.PI / 2); x.translate(-cx, -cz);
  const an = RUTAS[T.t].an, tr = (n0, col, a) => { x.beginPath(); for (let q = s.x - 40; q < s.x + 90; q += 2) { if (!T.cerr && (q < 0 || q > T.L)) continue; const p = P(q, n0); x.lineTo(...p); } x.strokeStyle = col; x.lineWidth = a; x.stroke(); }; tr(0, '#d9d2c4', an * 2 + 1); tr(0, '#3a3a3e', an * 2); x.setLineDash([3, 4]); tr(0, '#d9d2c455', .2); x.setLineDash([]);
  const co = (q, col, g) => { const [a, c] = P(q.x, q.n); x.save(); x.translate(a, c); x.rotate(-(rumbo(T, q.x) + g)); x.fillStyle = '#0008'; x.fillRect(-2, -.8, 4.2, 2); x.fillStyle = col; x.fillRect(-2, -.9, 4, 1.8); x.fillStyle = '#0a0d12'; x.fillRect(-.5, -.7, 1.3, 1.4); x.restore(); }; G.forEach(q => co(q, q.p.c.col, 0)); co(s, coche()?.col || '#f2a33a', e.ang * Math.PI / 180);
}
function finRuta(s, G, D) {
  const O = CO, c = O.pasos.at(-1).c, t = O.t, baja = (p, n) => { const z = c.p[p]; if (z) z.v = Math.max(5, Math.round(z.v - n)); }; baja('motor', 1 + azar()); baja('ruedas', t === 'd' ? 4 : 2.5); baja('frenos', t === 'd' ? 1 : 2.4); baja('suspension', 1.4); renueva(); J.tot.rutas++;
  const yo = O.pasos.at(-1); let l, ver, con; if (t === 'd') { yo.pt = Math.round(D.pu); l = [...O.pasos].sort((a, b) => b.pt - a.pt || (b.tu ? 1 : 0)); ver = p => p.pt.toLocaleString('es-ES', { useGrouping: 'always' }) + ' pts'; con = 'Aguanta la aguja en lo verde y enlaza curvas sin trompos: el multiplicador es lo que más suma'; }
  else { yo.ti = s.fin; O.pasos.forEach((p, i) => { if (!p.tu) p.ti = t === 's' ? p.cr.t : G.find(q => q.p === p).fin; }); l = [...O.pasos].sort((a, b) => a.ti - b.ti); ver = p => segundos(p.ti); con = s.salidas ? `Te has salido ${s.salidas === 1 ? 'una vez' : s.salidas + ' veces'}. Frena en cuanto se ilumine el botón` : s.cl < 4 ? 'Apura más en las curvas: la barra en verde te da un empujón a la salida' : 'Pilotas bien. Te falta coche: ruedas, suspensión y potencia'; }
  const pu = l.findIndex(p => p.tu) + 1; premiado(c, pu, l, pu > 1 ? con : '', ver);
}
function montaRuta(t, z, c, riv, T, cam) { CO = { t, z, T, cam, volver: 'rutas', pasos: [] }; for (const r of riv) { const f = r.f || fichaCon(r.c, z), p = { c: r.c, q: r.q, f, h: r.h }; if (t === 's') p.cr = cronoRuta(f, T, p.h); if (t === 'd') p.pt = Math.round(PDER[z] * (.55 + azar() * .5) * (r.k || 1)); CO.pasos.push(p); } CO.pasos.push({ c, tu: true }); guardar(); donde = 'ruta'; cierra(); callate(); vRuta(); }
Object.assign(ACC, {
  rutas: () => ir('rutas'), rzona: v => { RZ = +v; vRutas(); }, rotro: () => { do J.sel = (J.sel + 1) % J.coches.length; while (!mio(coche())); vRutas(); },
  rcorre: t => { const c = coche(), Z = ZONAS[RZ]; if (!c || !mio(c) || explicaR(t, 'rcorre') || !paga(Z.en)) return; const us = [c.m], q = barajar(DUENOS); montaRuta(t, RZ, c, [0, 1, 2].map(i => { const r = cocheRival(RZ, t, us); us.push(r.m); return { c: r, q: q[i], h: entre(NIV[RZ].h + (i - 1) * .09, .1, .96) }; }), trazaDe(t, RZ)); }
});
