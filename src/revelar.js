import { useEffect } from 'react';

// Animación de aparición: cada sección (menos la portada) entra cuando llega a la pantalla.
// Al tocar un link del menú (o cualquier link "#seccion"), la sección de destino se esconde
// y vuelve a entrar cuando termina el desplazamiento: la animación se repite sin recargar la página.

const PIEZAS = [
  '.wrap > :not(.grid, .group, .destacado__caja, .marco)',
  '.group > :not(.grid)',
  '.grid > :not(.marco)',
  '.destacado__caja > :not(.marco)',
].join(', ');

function preparar(sec) {
  sec.querySelectorAll(PIEZAS).forEach((el, i) => el.style.setProperty('--rv-i', Math.min(i, 8)));
  sec.querySelectorAll('.marco').forEach((el, i) => el.style.setProperty('--rv-i', Math.min(i + 1, 8)));
}

function mostrar(sec) {
  preparar(sec);
  sec.classList.add('is-visto');
  clearTimeout(sec._rvFin);
  sec._rvFin = setTimeout(() => sec.classList.add('rv-fin'), 2200);   // después, los hover vuelven a su ritmo
}

function esconder(sec) {
  clearTimeout(sec._rvFin);
  sec.classList.add('rv-fin');          // sin transición: se esconde de golpe
  sec.classList.remove('is-visto');
  void sec.offsetWidth;
  sec.classList.remove('rv-fin');
}

export function usarRevelar(clave) {
  useEffect(() => {
    const secciones = [...document.querySelectorAll('main > section:not(.hero)')];
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        obs.unobserve(e.target);
        mostrar(e.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    secciones.forEach((s) => {
      s.classList.add('revelar');
      if (!s.classList.contains('is-visto')) obs.observe(s);
    });

    const alTocar = (ev) => {
      const a = ev.target.closest('a[href^="#"]');
      if (!a) return;
      const destino = document.getElementById(a.getAttribute('href').slice(1));
      if (!destino || !destino.classList.contains('revelar')) return;
      obs.unobserve(destino);
      esconder(destino);
      let listo = false;
      const llegar = () => { if (listo) return; listo = true; window.removeEventListener('scrollend', llegar); mostrar(destino); };
      window.addEventListener('scrollend', llegar);
      setTimeout(llegar, 1100);           // por si el navegador no avisa el fin del scroll
    };
    document.addEventListener('click', alTocar);
    return () => { obs.disconnect(); document.removeEventListener('click', alTocar); };
  }, [clave]);
}
