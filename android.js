// Solo actúa dentro de la app de Android. En la web no hace nada.
const APK = /ChatarraAPK/.test(navigator.userAgent), nativo = (o, d = '') => { try { return prompt('chatarra:' + o, d) || ''; } catch { return ''; } };
if (APK) {
  // La partida se guarda también en un archivo de la app, por si el navegador interno pierde la suya
  try { const t = nativo('leer'), w = localStorage.getItem('chatarra'); if (t && !w) localStorage.setItem('chatarra', t); } catch { }
  let ult = null; const copia = () => { let t = null; try { t = localStorage.getItem('chatarra'); } catch { } if (t && t !== ult && nativo('guardar', t) === 'ok') ult = t; };
  window.copiaApk = copia; setInterval(copia, 4000); document.addEventListener('visibilitychange', () => { if (document.hidden) setTimeout(copia, 0); });
  // Lo que ocupa la muesca, en píxeles de la página
  window.margenes = (i, d, a) => { const s = document.documentElement.style; s.setProperty('--ii', i + 'px'); s.setProperty('--id', d + 'px'); s.setProperty('--ia', a + 'px'); };
  // Botón de volver: cierra la ventana, deja el trabajo o retrocede. Devuelve true si toca salir de la app
  window.atras = () => {
    const m = document.querySelector('#modal'), ve = e => e && !e.disabled && e.getClientRects().length; if (!m.hidden) { const b = [...m.querySelectorAll('[data-a=cierra],[data-a=ir]')].filter(ve)[0]; b?.click(); return false; }
    if (typeof donde === 'undefined' || ['garaje', 'titulo'].includes(donde)) return true; if (['carrera', 'ruta'].includes(donde) || MJ && ['carrera', 'ruta'].includes(MJ.tipo)) return false;
    const e = document.querySelector('#esc'), b = ['[data-a=dejar]', '[data-a=esdeja]', '[data-a=pieza][data-v=""]', '[data-a=ir][data-v=negocio]', '[data-a=ir][data-v=desguace]', '[data-a=ir][data-v=trabajos]', '[data-a=ir][data-v=garaje]', '[data-a=ir][data-v=taller]'].map(s => [...e.querySelectorAll(s)].filter(x => ve(x) && !x.closest('.tres,.puerta')).at(-1)).find(Boolean); b?.click(); return false;
  };
}
