import { maderas } from '../content.js';

// Componente "Terminaciones": una muestra de color por terminación y dónde se usa.
export default function Maderas() {
  return (
    <section className="section" id="maderas" aria-labelledby="maderas-h">
      <div className="wrap">
        <div className="section-head"><h2 id="maderas-h">{maderas.titulo}</h2><p>{maderas.bajada}</p></div>
        <div className="grid">
          {maderas.items.map((m) => (
            <article key={m.nombre} className="madera span-3">
              <div className={`madera__muestra ${m.veta ? 'madera__muestra--veta' : ''}`} style={{ '--tono': m.tono }} aria-hidden="true" />
              <h3>{m.nombre}</h3>
              <p>{m.uso}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
