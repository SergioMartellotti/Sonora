import { preguntas } from '../content.js';

export default function Preguntas() {
  return (
    <section className="section" id="preguntas" aria-labelledby="preguntas-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 section-head"><h2 id="preguntas-h">{preguntas.titulo}</h2><p className="muted">{preguntas.bajada}</p></div>
          <div className="faq span-6 start-7">
            {preguntas.items.map((q) => (
              <div key={q.p} className="faq__item"><h3>{q.p}</h3><p>{q.r}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
