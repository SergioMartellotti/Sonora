import { useEffect, useState } from 'react';
import { configInicial, secciones } from '../sections/registro.js';

const CLAVE = 'sonora-experimental-config';

// Mezcla lo guardado con el catálogo actual, así una sección nueva aparece aunque haya algo guardado.
function normalizar(c) {
  const orden = [...(c.orden || []).filter((id) => secciones[id]), ...Object.keys(secciones).filter((id) => !(c.orden || []).includes(id))];
  return {
    orden,
    activas: { ...configInicial.activas, ...c.activas },
    variantes: { ...configInicial.variantes, ...c.variantes },
  };
}

export function usarConfig() {
  const [config, setConfig] = useState(() => {
    try { return normalizar(JSON.parse(localStorage.getItem(CLAVE)) || configInicial); }
    catch { return normalizar(configInicial); }
  });
  useEffect(() => { localStorage.setItem(CLAVE, JSON.stringify(config)); }, [config]);

  const acciones = {
    alternar: (id) => setConfig((c) => ({ ...c, activas: { ...c.activas, [id]: !c.activas[id] } })),
    variante: (id, v) => setConfig((c) => ({ ...c, variantes: { ...c.variantes, [id]: v } })),
    mover: (id, paso) => setConfig((c) => {
      const orden = [...c.orden];
      const i = orden.indexOf(id), j = i + paso;
      if (j < 1 || j >= orden.length || i < 1) return c;   // la portada queda primera
      [orden[i], orden[j]] = [orden[j], orden[i]];
      return { ...c, orden };
    }),
    reiniciar: () => setConfig(normalizar(configInicial)),
    cargar: (c) => setConfig(normalizar(c)),
  };
  return [config, acciones];
}
