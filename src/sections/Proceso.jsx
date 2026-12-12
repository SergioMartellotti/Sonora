import { proceso } from '../content.js';
import { Foto } from './ui.jsx';

// Los pasos del trabajo, cada uno con su foto.
export default function Proceso() {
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
