import { proceso } from '../content.js';
import { Encabezado, Foto, unir } from './ui.jsx';

// Los tres pasos del trabajo, marcados sobre una regla de carpintero.
export default function Proceso({ principal }) {
  return (
    <section className="seccion fondo-papel" id="proceso" aria-labelledby="proceso-h">
      <div className="ancho">
        <Encabezado principal={principal} id="proceso-h" titulo={proceso.titulo} />
        <div className="proceso">
          <ol className="pasos" role="list">
            {proceso.pasos.map((p, i) => (
              <li key={p.titulo} className="paso">
                <span className="paso__num" aria-hidden="true">{i + 1}</span>
                <div className="paso__foto entra-foto"><Foto f={p.foto} sizes="(min-width: 760px) 32vw, 90vw" /></div>
                <div className="entra">
                  <h3>{unir(p.titulo)}</h3>
                  <p>{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
