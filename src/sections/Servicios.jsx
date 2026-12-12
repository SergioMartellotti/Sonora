import { servicios } from '../content.js';
import { Foto, Marco } from './ui.jsx';
import { Icono } from './iconos.jsx';
import { abrirVisor } from './Visor.jsx';

const verFotos = (s) => s.galeria && abrirVisor({ antetitulo: 'Qué hacemos', titulo: s.nombre, texto: s.linea, fotos: s.galeria });
const Mas = () => (
  <span className="servicio-mas" aria-hidden="true">Ver fotos
    <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

function Lista() {
  return (
    <ul className="rows">
      {servicios.items.map((s) => (
        <li key={s.nombre}>
          <button type="button" className="servicio-fila" onClick={() => verFotos(s)}>
            <span className="servicio-icono"><Icono nombre={s.icono} /></span>
            <span className="servicio-fila__txt"><span className="rows__name">{s.nombre}</span><span className="servicio-fila__linea">{s.linea}</span></span>
            <Mas />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Servicios({ variante }) {
  // Variante "tarjetas": sin foto, los servicios en tarjetas de a tres.
  if (variante === 'tarjetas') {
    return (
      <section className="section" id="servicios" aria-labelledby="servicios-h">
        <div className="wrap">
          <div className="section-head"><h2 id="servicios-h">{servicios.titulo}</h2><p>{servicios.bajada}</p></div>
          <div className="grid">
            {servicios.items.map((s, i) => (
              <button type="button" key={s.nombre} className="card servicio-card span-4" onClick={() => verFotos(s)}>
                <div className="servicio-card__top"><span className="servicio-icono servicio-icono--grande"><Icono nombre={s.icono} /></span><span className="servicio-card__num">{String(i + 1).padStart(2, '0')}</span></div>
                <h3>{s.nombre}</h3>
                <p>{s.linea}</p>
              <Mas />
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }
  // Variante "lista con foto" (por defecto).
  return (
    <section className="section" id="servicios" aria-labelledby="servicios-h" style={{ '--hm': 2 }}>
      <div className="wrap">
        <div className="grid grid--top fill">
          <div className="span-5">
            <div className="section-head"><h2 id="servicios-h">{servicios.titulo}</h2><p>{servicios.bajada}</p></div>
            <Lista />
          </div>
          <Marco className="span-6 start-7">
            <div className="frame frame--photo frame--square">
              <Foto f={servicios.foto} className="frame__img" />
            </div>
          </Marco>
        </div>
      </div>
    </section>
  );
}
