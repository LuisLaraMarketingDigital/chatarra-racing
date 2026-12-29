// Dibujo de los coches. Siluetas propias por tipo de carrocería, sin logotipos. Lienzo 520 x 190, morro a la derecha.
const FORMAS = {
  berlina: { r: 36, x: [112, 402], y: 136, forma: 'M30 140C23 128 22 108 28 97C36 88 62 84 94 80L150 47C170 36 202 32 240 32C284 32 306 40 330 58L358 78C410 80 460 86 484 96C497 102 501 116 498 130L494 143L446 144A44 44 0 0 0 358 144L156 144A44 44 0 0 0 68 144L38 144Z', v1: 'M164 76L180 53C194 45 214 42 233 42L237 76Z', v2: 'M247 76L243 42C280 42 300 50 316 62L333 76Z', brillo: 'M262 76L276 43H298L286 76ZM184 76L200 48H212L198 76Z', puerta: 'M243 82L247 137H336C346 120 343 98 337 81', mano: 'M254 96H274', piloto: 'M25 100H42V118H24Z', optica: 'M470 98C482 98 492 103 494 112L474 114Z', golpes: 'M22 128H52M476 128H500', corre: '', tubo: [24, 142] },
  compacto: { r: 36, x: [112, 402], y: 136, forma: 'M54 142C46 128 46 108 50 96L64 82L96 45C112 36 150 33 210 33C264 33 290 42 316 60L342 80C398 82 446 88 470 98C482 104 485 118 482 130L478 143L446 144A44 44 0 0 0 358 144L156 144A44 44 0 0 0 68 144L58 144Z', v1: 'M82 75L106 50C118 44 140 42 158 42L160 75Z', v2: 'M170 75L168 42C240 40 276 46 300 62L317 75Z', brillo: 'M186 75L206 41H232L212 75ZM112 75L126 45H136L122 75Z', puerta: 'M166 81L170 137H322C332 120 329 98 323 81', mano: 'M178 95H198', piloto: 'M50 97H64V117H49Z', optica: 'M456 98C470 100 478 104 480 113L460 115Z', golpes: 'M44 128H70M462 128H486', corre: 'translate(-14 1)', tubo: [46, 142] },
  cupe: { r: 34, x: [128, 392], y: 138, forma: 'M44 142C36 130 36 110 42 100C48 91 68 87 94 84L146 54C168 42 196 39 232 39C270 39 292 46 312 63L334 80C390 82 446 87 472 96C486 102 491 117 488 130L483 143L433 144A41 41 0 0 0 351 144L169 144A41 41 0 0 0 87 144L52 144Z', v1: 'M146 79L174 60C190 51 208 48 230 48L234 79Z', v2: 'M243 79L239 48C274 47 292 55 307 67L320 79Z', brillo: 'M256 79L268 49H288L278 79ZM178 79L194 55H206L194 79Z', puerta: 'M239 84L243 138H330C338 122 334 100 326 84', mano: 'M250 98H270', piloto: 'M40 101H58V113H39Z', optica: 'M462 98C476 99 484 105 485 114L464 116Z', golpes: 'M34 128H64M466 128H492', corre: 'translate(-10 2)', tubo: [38, 143] },
  clasico: { r: 29, x: [151, 364], y: 143, forma: 'M96 146C84 138 82 118 88 104C92 88 104 77 122 70C136 62 142 50 156 41C178 30 214 27 250 28C286 29 304 40 318 62L326 73C364 76 400 83 416 97C430 106 436 122 433 135L428 146L401 146A37 37 0 0 0 327 146L188 146A37 37 0 0 0 114 146L98 146Z', v1: 'M150 74C154 58 166 47 184 42L205 39L208 74Z', v2: 'M218 74L215 38C250 36 284 39 296 52L308 74Z', brillo: 'M232 74L248 38H268L254 74ZM166 74L178 46H187L178 74Z', puerta: 'M214 80L216 139H317C322 122 318 96 311 80', mano: 'M290 92H306', piloto: 'M87 102H99V115H85Z', optica: 'M412 96C426 98 432 104 431 112C427 119 416 118 411 112Z', golpes: 'M80 135H104M418 135H440', corre: 'translate(396 21) scale(-.7 .7)', tubo: [86, 146] }
};
// Rellenos comunes: van una sola vez en la página
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="cLuz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".08"/><stop offset=".5" stop-color="#000" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".68"/></linearGradient>
<linearGradient id="cCristal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#51606a"/><stop offset=".45" stop-color="#20282d"/><stop offset="1" stop-color="#0c0f11"/></linearGradient>
<linearGradient id="cVacio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1613"/><stop offset="1" stop-color="#3a3028"/></linearGradient>
<radialGradient id="cLlanta" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#c9ced1"/><stop offset=".6" stop-color="#70777b"/><stop offset="1" stop-color="#34383a"/></radialGradient>
<linearGradient id="cHaz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient>
${Object.entries(FORMAS).map(([k, f]) => `<clipPath id="cF${k}"><path d="${f.forma}"/></clipPath>`).join('')}</defs></svg>`;
// Detalles que distinguen a los tres compactos
const EXTRA = {
  corsa: '<path d="M65 143A47 47 0 0 1 159 143M355 143A47 47 0 0 1 449 143" fill="none" stroke="#1b1a19" stroke-width="8"/><path d="M92 40L70 34L60 42L84 54Z" fill="#1b1a19"/>',
  p205: '<path d="M160 117H354V127H160ZM51 117H64V127H50ZM452 119H483V127H453Z" fill="#191817"/><path d="M160 118.500H354" stroke="#b9bec1" stroke-width="1.500"/><path d="M66 81L98 47" stroke="#191817" stroke-width="9"/>',
  golf: '<path d="M158 137H356" stroke="#141312" stroke-width="10"/><path d="M338 78L342 80C398 82 446 88 470 98" fill="none" stroke="#141312" stroke-width="3"/><path d="M64 108H340" stroke="#0b0a09" stroke-opacity=".7" stroke-width="2.500"/>'
};
const LLANTA = { s600: 'chapa', corsa: 'cinco', golf: 'chapa', s124: 'cinco', p205: 'huecos', m3: 'radios' };
function llanta(m, r = 36) {
  const e = LLANTA[m], g = r * .64, giro = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n)).join('');
  return `<circle r="${r}" fill="#12100f"/><circle r="${r - 1}" fill="none" stroke="#35302c" stroke-width="2"/><circle r="${g}" fill="url(#cLlanta)"/>` + (e === 'chapa' ? `<circle r="${g * .55}" fill="#aeb4b7" stroke="#4d5356" stroke-width="2"/>` + giro(8, a => `<circle cx="0" cy="${-g * .78}" r="${g * .1}" fill="#17181a" transform="rotate(${a})"/>`) : e === 'huecos' ? giro(9, a => `<ellipse cx="0" cy="${-g * .62}" rx="${g * .13}" ry="${g * .24}" fill="#17181a" transform="rotate(${a})"/>`) : giro(e === 'radios' ? 10 : 5, a => `<path d="M0 0V${-g * .88}" stroke="${e === 'radios' ? '#e3e7e9' : '#17181a'}" stroke-width="${e === 'radios' ? 2.2 : 5}" stroke-linecap="round" transform="rotate(${a})"/>`)) + `<circle r="${r * .14}" fill="#b7bcbf"/>`;
}
// o: {ruedas, motor, abierto, luces, interior, escape, ox, fijas:false → ruedas aparte para que giren}
function dibuja(m, col, o = {}) {
  const f = FORMAS[COCHES[m].tipo], ox = (o.ox ?? 50) / 100, [a, b] = f.x, y = f.y, R = f.r, br = R + 8, W = `x="20" y="26" width="484" height="122"`;
  const hueco = (x) => `M${x - br - 2} 148V${y - br}H${x + br + 2}V148Z`;
  const taco = (x, s) => `<path d="M${x} ${y + 8}H${x + 22}L${x + 34} 173H${x - 12}Z" fill="#7d3a17" stroke="#2a150a" stroke-width="2"/>`;
  return `<svg class="coche" viewBox="0 0 520 190" role="img" aria-label="${COCHES[m].m} ${COCHES[m].n}${o.ruedas === false ? ', sin ruedas' : ''}">
<ellipse cx="262" cy="173" rx="${m === 's600' ? 190 : 246}" ry="9" fill="#000" opacity=".6"/>
${o.luces ? `<path d="M${COCHES[m].tipo === 'clasico' ? 430 : 480} 106L640 88V160Z" fill="url(#cHaz)"/>` : ''}
<path d="${hueco(a)}${hueco(b)}" fill="#0a0908"/>
${o.escape === false ? '' : `<path d="M${f.tubo[0]} ${f.tubo[1]}h26" stroke="#80878b" stroke-width="6" stroke-linecap="round"/><path d="M${f.tubo[0] - 2} ${f.tubo[1]}h5" stroke="#0a0908" stroke-width="4"/>`}
${o.ruedas === false ? `<circle cx="${a}" cy="${y - 2}" r="${R / 2}" fill="#6b4630"/><circle cx="${a}" cy="${y - 2}" r="7" fill="#2b211b"/><circle cx="${b}" cy="${y - 2}" r="${R / 2}" fill="#6b4630"/><circle cx="${b}" cy="${y - 2}" r="7" fill="#2b211b"/>${taco(a + br + 14)}${taco(b - br - 36)}` : ''}
<path d="${f.forma}" fill="${col}"/>
<g clip-path="url(#cF${COCHES[m].tipo})"><rect ${W} fill="url(#cLuz)"/>
<path d="M24 101C120 90 380 90 500 106" fill="none" stroke="#fff" stroke-opacity="${.35 + (1 - ox) * .3}" stroke-width="2"/><path d="M24 105C120 94 380 94 500 110V122C380 106 120 106 24 118Z" fill="#000" fill-opacity=".16"/>
${ox < .1 ? '<path d="M150 20L240 20L150 160H70Z" fill="#fff" fill-opacity=".07"/><path d="M300 20L330 20L240 160H214Z" fill="#fff" fill-opacity=".09"/>' : ''}
<image href="img/mugre.webp" ${W} preserveAspectRatio="none" opacity="${(ox * .85).toFixed(2)}"/><image href="img/oxido.webp" ${W} preserveAspectRatio="none" opacity="${Math.min(1, ox * 1.15).toFixed(2)}"/><rect x="20" y="134" width="484" height="14" fill="#0d0b0a" opacity=".75"/></g>
<path d="${f.v1}" fill="url(#${o.interior === false ? 'cVacio' : 'cCristal'})" stroke="#0b0a09" stroke-width="3"/><path d="${f.v2}" fill="url(#${o.interior === false ? 'cVacio' : 'cCristal'})" stroke="#0b0a09" stroke-width="3"/>
<path d="${f.brillo}" fill="#fff" fill-opacity="${o.interior === false ? .05 : .13}"/><path d="${f.puerta}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="2"/><path d="${f.mano}" stroke="#b9bec1" stroke-width="3" stroke-linecap="round"/>
<path d="${f.piloto}" fill="${o.luces ? '#e8351f' : '#7c1b12'}" stroke="#200805" stroke-width="2"/><path d="${f.optica}" fill="${o.luces ? '#ffe9b0' : '#a9b0b3'}" stroke="#1a1816" stroke-width="2"/><path d="${f.golpes}" stroke="#3a3b3b" stroke-width="7" stroke-linecap="round"/>
${EXTRA[m] || ''}
${m === 'm3' ? `<path d="M30 92L24 72H64L74 82" fill="${col}" stroke="#0b0a09" stroke-width="2"/>` : ''}
${o.abierto ? `<g transform="${f.corre}"><path d="M352 79C400 80 440 85 466 92L462 118H352Z" fill="#0b0a09" stroke="#000" stroke-width="2"/><path d="M352 79L362 24L462 8" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M436 88L430 14" stroke="#7b8286" stroke-width="2.5"/>${o.motor === false ? '' : '<path d="M368 92H430V116H364Z" fill="#565c5f"/><path d="M372 84H426V94H372Z" fill="#8b9194"/><path d="M380 78V86M394 78V86M408 78V86M420 78V86" stroke="#c0762c" stroke-width="4" stroke-linecap="round"/><circle cx="440" cy="104" r="10" fill="none" stroke="#9aa0a3" stroke-width="4"/><path d="M366 102H430M372 109H424" stroke="#2c3032" stroke-width="2"/>'}</g>` : ''}
${o.ruedas === false || o.fijas === false ? '' : f.x.map(x => `<g transform="translate(${x} ${y})">${llanta(m, R)}</g>`).join('')}</svg>` + (o.fijas === false ? f.x.map(x => `<svg class="gira" viewBox="-40 -40 80 80" style="left:${(x - 40) / 5.2}%;top:${(y - 40) / 1.9}%;width:${80 / 5.2}%" aria-hidden="true">${llanta(m, R)}</svg>`).join('') : '');
}
const pintaCoche = (c, o = {}) => dibuja(c.m, c.col, { ox: c.ox, ruedas: !!c.p.ruedas, motor: !!c.p.motor, interior: !!c.p.interior, escape: !!c.p.escape, ...o });
