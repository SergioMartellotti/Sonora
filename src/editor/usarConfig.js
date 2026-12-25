import { useEffect, useState } from 'react';
import { configInicial, secciones } from '../sections/registro.js';

const CLAVE = 'sonora-paginas-2';          // cambiarla si se reordenan las páginas: lo guardado en cada navegador empieza de nuevo

// Mezcla lo guardado con el catálogo actual, así una sección nueva aparece aunque haya algo guardado.
function normalizar(c) {
  const una = (id) => {
    const de = configInicial.paginas[id], g = c.paginas?.[id];
    if (!g?.orden) return de;
    return {
      orden: [...g.orden.filter((s) => de.orden.includes(s)), ...de.orden.filter((s) => !g.orden.includes(s))],
      activas: de.orden.filter((s) => secciones[s].fija || (g.orden.includes(s) ? g.activas?.includes(s) : de.activas.includes(s))),
    };
  };
  return {
    paginas: Object.fromEntries(Object.keys(configInicial.paginas).map((id) => [id, una(id)])),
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

  const cambiar = (pagina, f) => setConfig((c) => ({ ...c, paginas: { ...c.paginas, [pagina]: { ...c.paginas[pagina], ...f(c.paginas[pagina]) } } }));
  const acciones = {
    // Las activas quedan siempre en el orden del catálogo: si no, prender y apagar lo mismo contaría como un cambio.
    alternar: (pagina, id) => cambiar(pagina, ({ activas }) => ({
      activas: configInicial.paginas[pagina].orden.filter((s) => (s === id ? !activas.includes(s) : activas.includes(s))),
    })),
    mover: (pagina, id, paso) => cambiar(pagina, (p) => {
      const orden = [...p.orden];
      const i = orden.indexOf(id), j = i + paso;
      if (j < 0 || j >= orden.length || secciones[orden[i]].fija || secciones[orden[j]].fija) return p;   // la portada queda primera
      [orden[i], orden[j]] = [orden[j], orden[i]];
      return { orden };
    }),
    variante: (id, v) => setConfig((c) => ({ ...c, variantes: { ...c.variantes, [id]: v } })),
    reiniciar: () => setConfig(INICIAL),
    cargar: (c) => setConfig(normalizar(c)),
  };
  return [config, acciones];
}
