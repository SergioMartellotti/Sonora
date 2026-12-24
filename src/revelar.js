import { useEffect } from 'react';

// Aparición: cada pieza marcada entra cuando llega a la pantalla (los estilos están en app.css, "Aparición").
//   .entra        texto: se aclara
//   .entra-foto   foto: se abre como una puerta corrediza
//   .entra-linea  la línea fina de los marcos: se dibuja
//   .entra-copa   las hojas del árbol: crecen desde donde nacen
// Al tocar un link "#seccion", las piezas de esa sección se esconden y vuelven a entrar al llegar.
// Si se pasa rápido (arrastrando la barra o con un envión), se muestran sin animación: si no, se vería la página vacía.
const PIEZAS = '.entra, .entra-foto, .entra-linea, .entra-copa';
const RAPIDO = 2.5;   // píxeles por milisegundo

export function usarRevelar(clave) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const esperan = new Set();
    const soltar = (p) => { esperan.delete(p); obs.unobserve(p); };
    const esperar = (p) => { esperan.add(p); obs.observe(p); };

    // Se marca con un atributo y no con una clase: React reescribe las clases al actualizar y la borraría.
    const obs = new IntersectionObserver((entradas) => {
      entradas.filter((e) => e.isIntersecting && esperan.has(e.target)).forEach((e, turno) => {
        soltar(e.target);
        e.target.style.setProperty('--turno', Math.min(turno, 6));
        e.target.dataset.visto = '';
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    const mostrarYa = (hasta) => {
      [...esperan].filter((p) => p.getBoundingClientRect().top < hasta).forEach((p) => {
        soltar(p);
        p.classList.add('sin-transicion');
        p.dataset.visto = '';
      });
    };

    document.querySelectorAll(PIEZAS).forEach((p) => { if (!('visto' in p.dataset)) esperar(p); });
    // Lo que ya está a la vista se queda como está: si no, al recargar en el medio de la página desaparecería y volvería a entrar.
    mostrarYa(window.innerHeight);
    document.documentElement.classList.add('con-aparicion');

    let y = window.scrollY;
    let t = performance.now();
    const alDesplazar = () => {
      const ahora = performance.now();
      if (ahora - t < 4) return;
      const velocidad = Math.abs(window.scrollY - y) / Math.min(ahora - t, 50);   // el tope, para el primer movimiento después de una pausa
      y = window.scrollY;
      t = ahora;
      if (velocidad > RAPIDO) mostrarYa(window.innerHeight * 2);   // hasta una pantalla más abajo de lo que se ve
    };

    const alTocar = (ev) => {
      const href = ev.target.closest?.('a[href^="#"]')?.getAttribute('href');
      const destino = href?.length > 1 && document.getElementById(href.slice(1));
      if (!destino || destino.tagName === 'MAIN') return;
      const piezas = [...destino.querySelectorAll(PIEZAS)];
      piezas.forEach((p) => { soltar(p); p.classList.add('sin-transicion'); delete p.dataset.visto; });
      void destino.offsetWidth;            // aplica el estado escondido antes de devolver la transición
      piezas.forEach((p) => p.classList.remove('sin-transicion'));

      let listo = false;
      const llegar = () => {
        if (listo) return;
        listo = true;
        window.removeEventListener('scrollend', llegar);
        piezas.forEach(esperar);
      };
      const inicio = window.scrollY;
      window.addEventListener('scrollend', llegar);
      setTimeout(() => { if (Math.abs(window.scrollY - inicio) < 2) llegar(); }, 160);   // ya estaba en su lugar
      setTimeout(llegar, 1200);            // por si el navegador no avisa el fin del desplazamiento
    };

    window.addEventListener('scroll', alDesplazar, { passive: true });
    document.addEventListener('click', alTocar);
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', alDesplazar);
      document.removeEventListener('click', alTocar);
    };
  }, [clave]);
}
