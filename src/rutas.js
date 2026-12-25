import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { paginas } from './paginas.js';

// Pasar de una página a otra sin recargar. Los links son <a> comunes, así también se abren en otra pestaña.
const BASE = import.meta.env.BASE_URL;
const PEDIDO = 'ancla:pedido';

// true al recargar y con los botones Atrás y Adelante: la persona ya tenía su lugar y no hay que llevarla a otro.
let vuelve = performance.getEntriesByType('navigation')[0]?.type === 'reload';

// La dirección de una página: href('cocinas') o href('cocinas', 'japandi') para llegar a una parte.
export const href = (id, ancla = '') => BASE + paginas[id].ruta + (ancla && `#${ancla}`);

// De la dirección a la página: '/Sonora/trabajos/' => 'trabajos'. Si no existe, 'perdida'.
export function leerPagina(direccion) {
  if (!direccion.startsWith(BASE)) return 'perdida';
  const ruta = direccion.slice(BASE.length).replace(/index\.html$/, '').replace(/([^/])$/, '$1/');
  return Object.keys(paginas).find((id) => paginas[id].ruta === ruta) || 'perdida';
}

// Devuelve la página actual y "vez", que cambia con cada paso: 0 es la primera, la que vino dibujada.
// "vuelve" es true con los botones Atrás y Adelante: ahí se repone el lugar donde estaba la persona.
export function usarPagina(inicial) {
  const [estado, setEstado] = useState({ pagina: inicial, y: 0, vez: 0, vuelve: false });

  useEffect(() => {
    let actual = inicial;
    // Cada lugar del historial lleva un número, para recordar a qué altura de la página se lo dejó.
    const alturas = new Map();
    let lugar = history.state?.lugar ?? 0;
    let ultimo = lugar;
    history.replaceState({ lugar }, '');

    // Se dibuja en el momento: así, al volver, la página ya tiene su altura cuando se repone el lugar.
    const mostrar = (pagina, y) => {
      actual = pagina;
      flushSync(() => setEstado((e) => ({ pagina, y, vez: e.vez + 1, vuelve })));
    };

    const alTocar = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target || a.origin !== location.origin) return;
      const destino = leerPagina(a.pathname);
      const misma = destino === actual;
      if (destino === 'perdida' || (misma && a.hash === '#contenido')) return;   // eso lo resuelve el navegador
      e.preventDefault();
      if (misma && !a.hash) {
        window.scrollTo(0, 0);
        if (location.hash) history.replaceState({ lugar }, '', a.pathname);
        return;
      }
      alturas.set(lugar, window.scrollY);
      lugar = ++ultimo;
      history.pushState({ lugar }, '', a.pathname + a.hash);
      vuelve = false;
      if (misma) window.dispatchEvent(new Event(PEDIDO));
      else mostrar(destino, 0);
    };

    const alVolver = () => {
      // Sin número: es un ancla de la misma página («Ir al contenido») y el navegador ya se movió.
      vuelve = history.state?.lugar !== undefined;
      if (!vuelve) { lugar = ++ultimo; history.replaceState({ lugar }, ''); return; }
      alturas.set(lugar, window.scrollY);
      lugar = history.state.lugar;
      const pagina = leerPagina(location.pathname);
      const y = alturas.get(lugar) ?? 0;
      if (pagina !== actual) mostrar(pagina, y);
      else window.scrollTo({ top: y, behavior: 'instant' });
    };

    // Al recargar, el lugar lo repone el navegador. Con la página ya cargada, este archivo.
    const alIrse = () => { history.scrollRestoration = 'auto'; };
    const alLlegar = () => { history.scrollRestoration = 'manual'; };
    if (document.readyState === 'complete') alLlegar();

    document.addEventListener('click', alTocar);
    window.addEventListener('popstate', alVolver);
    window.addEventListener('pagehide', alIrse);
    window.addEventListener('pageshow', alLlegar);
    return () => {
      document.removeEventListener('click', alTocar);
      window.removeEventListener('popstate', alVolver);
      window.removeEventListener('pagehide', alIrse);
      window.removeEventListener('pageshow', alLlegar);
    };
  }, [inicial]);

  return estado;
}

// Para las partes que hay que abrir y no solo mostrar: en …/cocinas/#japandi llama a alPedir('japandi', llevar).
// Avisa al entrar y con cada link, aunque sea el mismo de antes. llevar es false si la persona ya tenía su lugar.
export function usarAncla(alPedir) {
  const ultima = useRef(alPedir);
  useEffect(() => { ultima.current = alPedir; });
  useEffect(() => {
    const avisar = () => { if (location.hash) ultima.current(location.hash.slice(1), !vuelve); };
    avisar();
    window.addEventListener(PEDIDO, avisar);
    window.addEventListener('hashchange', avisar);
    return () => { window.removeEventListener(PEDIDO, avisar); window.removeEventListener('hashchange', avisar); };
  }, []);
}
