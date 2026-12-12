import { useRef, useState } from 'react';
import { destacado } from '../content.js';
import { Foto, Marco } from './ui.jsx';

// Trabajo destacado: foto grande a la izquierda, ficha a la derecha con una banda oscura
// que se monta sobre la foto. Las flechas pasan al proyecto siguiente.
export default function Destacado() {
  const [i, setI] = useState(0);
  const total = destacado.items.length;
  const p = destacado.items[i];
  const ir = (paso) => setI((n) => (n + paso + total) % total);
  const dos = (n) => String(n).padStart(2, '0');
  // En el celular también se pasa de proyecto deslizando la foto con el dedo.
  const toque = useRef(null);
  const alTocar = (e) => { toque.current = e.touches[0].clientX; };
  const alSoltar = (e) => {
    if (toque.current == null) return;
    const dx = e.changedTouches[0].clientX - toque.current;
    toque.current = null;
    if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
  };

  return (
    <section className="section destacado" id="destacado" aria-labelledby="destacado-h">
      <div className="wrap">
        <div className="section-head">
          <p className="t-label">{destacado.antetitulo}</p>
          <h2 id="destacado-h" className="destacado__titulo">{destacado.titulo}</h2>
        </div>
        <div className="destacado__caja">
          <Marco className="destacado__foto" lado="izquierda">
            <div className="destacado__img" key={i} onTouchStart={alTocar} onTouchEnd={alSoltar}><Foto f={p} /></div>
          </Marco>
          <div className="destacado__ficha" key={'f' + i} aria-live="polite">
            <h3 className="destacado__banda">{p.proyecto}</h3>
            <dl className="destacado__datos">
              <div className="destacado__dato"><dt>Ubicación</dt><dd>{p.lugar}</dd></div>
              <div className="destacado__dato"><dt>Estado</dt><dd>{p.estado}</dd></div>
              <div className="destacado__dato"><dt>Descripción</dt><dd>{p.descripcion}</dd></div>
            </dl>
            <div className="destacado__nav">
              <button type="button" className="destacado__flecha" onClick={() => ir(-1)} aria-label="Proyecto anterior">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <span className="destacado__cuenta"><b>{dos(i + 1)}</b> / {dos(total)}</span>
              <button type="button" className="destacado__flecha" onClick={() => ir(1)} aria-label="Proyecto siguiente">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
