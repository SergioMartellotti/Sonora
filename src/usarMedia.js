import { useSyncExternalStore } from 'react';

// true mientras se cumpla la consulta de pantalla: usarMedia('(min-width: 960px)').
export function usarMedia(consulta) {
  return useSyncExternalStore(
    (avisar) => {
      const m = matchMedia(consulta);
      m.addEventListener('change', avisar);
      return () => m.removeEventListener('change', avisar);
    },
    () => matchMedia(consulta).matches,
    () => false,                 // al compilar no hay pantalla
  );
}
