import { useEffect, useState } from 'react';
import { configInicial, secciones } from '../sections/registro.js';

const CLAVE = 'sonora-opciones';

// Mezcla lo guardado con el catálogo actual, así una sección nueva aparece aunque haya algo guardado.
function normalizar(c) {
  const elegido = c.orden?.length ? c.orden : configInicial.orden;
  return {
    orden: [...elegido.filter((id) => secciones[id]), ...Object.keys(secciones).filter((id) => !elegido.includes(id))],
    activas: { ...configInicial.activas, ...c.activas },
    variantes: { ...configInicial.variantes, ...c.variantes },
  };
}

const INICIAL = normalizar(configInicial);
const esInicial = (c) => JSON.stringify(c) === JSON.stringify(INICIAL);

// Lo que se eligió en este navegador con el panel, o null si está como al principio.
export function leerEleccion() {
  try {
    const c = normalizar(JSON.parse(localStorage.getItem(CLAVE)));
    return esInicial(c) ? null : c;
  } catch { return null; }
}

export function usarConfig() {
  const [config, setConfig] = useState(() => leerEleccion() || INICIAL);

  // Se guarda solo si se cambió algo: si no, quien ya entró una vez seguiría viendo la versión vieja después de publicar otra.
  // Con el almacenamiento bloqueado (algunos navegadores en modo privado) falla, y la elección dura lo que la visita.
  useEffect(() => {
    try {
      if (esInicial(config)) localStorage.removeItem(CLAVE);
      else localStorage.setItem(CLAVE, JSON.stringify(config));
    } catch { /* no se guarda */ }
  }, [config]);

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
    reiniciar: () => setConfig(INICIAL),
    cargar: (c) => setConfig(normalizar(c)),
  };
  return [config, acciones];
}
