import { useRef } from 'react';

// Pasar de una cosa a otra deslizando con el dedo. Devuelve los eventos para poner en el elemento.
export function usarDeslizar(ir) {
  const inicio = useRef(null);
  return {
    onTouchStart: (e) => { inicio.current = e.touches.length === 1 ? e.touches[0] : null; },
    onTouchEnd: (e) => {
      if (!inicio.current) return;
      const dx = e.changedTouches[0].clientX - inicio.current.clientX;
      const dy = e.changedTouches[0].clientY - inicio.current.clientY;
      inicio.current = null;
      // Más horizontal que vertical: si no, la persona está bajando por la página.
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) ir(dx < 0 ? 1 : -1);
    },
  };
}
