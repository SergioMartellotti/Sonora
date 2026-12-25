import { preguntas } from '../content.js';
import { Encabezado } from './ui.jsx';

export default function Preguntas({ principal }) {
  return (
    <section className="seccion fondo-papel" id="preguntas" aria-labelledby="preguntas-h">
      <div className="ancho preguntas">
        <Encabezado principal={principal} id="preguntas-h" titulo={preguntas.titulo} bajada={preguntas.bajada} />
        <div className="preguntas__lista entra">
          {preguntas.items.map((q, i) => (
            <details key={q.p} open={i === 0}>
              <summary>{q.p}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></summary>
              <p>{q.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
