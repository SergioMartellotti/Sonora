import { useEffect, useState } from 'react';
import { paginas } from '../paginas.js';
import { secciones } from '../sections/registro.js';

// Panel para elegir las secciones de la página que se está viendo. Se abre con el botón "Opciones" o con ?editar en la dirección.
// Para la versión final del cliente, poné MOSTRAR_PANEL en false en App.jsx.
export default function Panel({ pagina, config, acciones }) {
  const [abierto, setAbierto] = useState(false);
  const [copiado, setCopiado] = useState(false);
  useEffect(() => { if (new URLSearchParams(location.search).has('editar')) setAbierto(true); }, []);
  const { orden, activas } = config.paginas[pagina];

  function copiar() {
    navigator.clipboard.writeText(JSON.stringify(config, null, 2)).then(() => {
      setCopiado(true); setTimeout(() => setCopiado(false), 1800);
    });
  }
  function pegar() {
    const t = prompt('Pegá la configuración que te mandaron:');
    if (!t) return;
    try { acciones.cargar(JSON.parse(t)); } catch { alert('Ese texto no es una configuración válida.'); }
  }

  if (!abierto) {
    return <button type="button" className="panel-abrir" onClick={() => setAbierto(true)}>Opciones</button>;
  }
  return (
    <aside className="opciones" aria-label="Opciones de la página">
      <div className="opciones__cab">
        <strong>Secciones de «{paginas[pagina].menu}»</strong>
        <button type="button" className="opciones__x" aria-label="Cerrar opciones" onClick={() => setAbierto(false)}>×</button>
      </div>
      <ol className="opciones__lista">
        {orden.map((id, i) => {
          const s = secciones[id];
          const activa = activas.includes(id);
          return (
            <li key={id} className={activa ? '' : 'is-apagada'}>
              <label>
                <input type="checkbox" checked={activa} disabled={s.fija} onChange={() => acciones.alternar(pagina, id)} />
                <span>{s.nombre}</span>
              </label>
              {!s.fija && (
                <span className="opciones__mover">
                  <button type="button" aria-label={`Subir ${s.nombre}`} disabled={i === 0 || secciones[orden[i - 1]].fija} onClick={() => acciones.mover(pagina, id, -1)}>↑</button>
                  <button type="button" aria-label={`Bajar ${s.nombre}`} disabled={i === orden.length - 1} onClick={() => acciones.mover(pagina, id, 1)}>↓</button>
                </span>
              )}
              {s.variantes && activa && (
                <select aria-label={`Diseño de ${s.nombre}`} value={config.variantes[id]} onChange={(e) => acciones.variante(id, e.target.value)}>
                  {Object.entries(s.variantes).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                </select>
              )}
            </li>
          );
        })}
      </ol>
      <div className="opciones__pie">
        <button type="button" onClick={copiar}>{copiado ? 'Copiada' : 'Copiar elección'}</button>
        <button type="button" onClick={pegar}>Pegar elección</button>
        <button type="button" onClick={acciones.reiniciar}>Volver al original</button>
      </div>
    </aside>
  );
}
