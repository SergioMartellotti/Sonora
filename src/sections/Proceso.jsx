import { proceso } from '../content.js';
import { Foto } from './ui.jsx';

export default function Proceso({ variante }) {
  // Variante "línea": los pasos en texto, sin fotos, numerados grandes.
  if (variante === 'linea') {
    return (
      <section className="section ground-surface" id="proceso" aria-labelledby="proceso-h">
        <div className="wrap">
          <div className="section-head"><h2 id="proceso-h">{proceso.titulo}</h2></div>
          <ol className="pasos-linea grid">
            {proceso.pasos.map((p, i) => (
              <li key={p.titulo} className="span-4">
                <span className="pasos-linea__num">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }
  return (
    <section className="section ground-surface" id="proceso" aria-labelledby="proceso-h" style={{ '--hm': 2 }}>
      <div className="wrap">
        <div className="section-head"><h2 id="proceso-h">{proceso.titulo}</h2></div>
        <div className="grid">
          {proceso.pasos.map((p, i) => (
            <article key={p.titulo} className="card card--row card--open span-4">
              <span className="step-num">{i + 1}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
              <div className="panel"><Foto f={p} className="frame__img" /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
