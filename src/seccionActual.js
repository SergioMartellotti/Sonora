import { useEffect, useState } from 'react';

// Devuelve el id de la sección que está pasando por el tercio superior de la pantalla, para marcarla en el menú.
export function usarSeccionActual(clave) {
  const [actual, setActual] = useState('');
  useEffect(() => {
    const obs = new IntersectionObserver((entradas) => {
      const e = entradas.filter((x) => x.isIntersecting).pop();
      if (e) setActual(e.target.id);
    }, { rootMargin: '-34% 0px -65% 0px' });
    document.querySelectorAll('main > section, main + footer').forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [clave]);
  return actual;
}
