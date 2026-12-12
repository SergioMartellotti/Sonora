import { useEffect, useRef, useState } from 'react';

// Visor de fotos: se abre encima de la página (un "pop-up") con las fotos de un trabajo o de un servicio.
// Cualquier componente lo abre con abrirVisor({ antetitulo, titulo, texto, fotos: [{ src, alt, etiqueta }] }).
// Se pasa de foto con las flechas, el teclado (← →), deslizando con el dedo o con las miniaturas; Esc lo cierra.
export function abrirVisor(datos) {
  window.dispatchEvent(new CustomEvent('visor:abrir', { detail: datos }));
}

const Flecha = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={dir < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
);

export default function Visor() {
  const dlg = useRef(null);
  const volver = useRef(null);
  const toque = useRef(null);
  const [d, setD] = useState(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const abrir = (e) => { volver.current = document.activeElement; setD(e.detail); setI(e.detail.inicio || 0); };
    window.addEventListener('visor:abrir', abrir);
    return () => window.removeEventListener('visor:abrir', abrir);
  }, []);
  useEffect(() => { if (d && !dlg.current.open) dlg.current.showModal(); }, [d]);

  const n = d ? d.fotos.length : 0;
  const ir = (paso) => setI((x) => (x + paso + n) % n);
  const cerrar = () => dlg.current?.close();
  const alCerrar = () => { setD(null); volver.current?.focus?.(); };
  const dos = (x) => String(x).padStart(2, '0');
  const f = d ? d.fotos[i] : null;

  return (
    <dialog ref={dlg} className="visor" aria-labelledby="visor-t" onClose={alCerrar}
      onClick={(e) => { if (e.target === dlg.current) cerrar(); }}
      onKeyDown={(e) => { if (n > 1 && e.key === 'ArrowRight') ir(1); if (n > 1 && e.key === 'ArrowLeft') ir(-1); }}>
      {d && (
        <div className="visor__caja">
          <header className="visor__cab">
            <div>
              {d.antetitulo && <p className="visor__ante">{d.antetitulo}</p>}
              <h2 id="visor-t" className="visor__titulo">{d.titulo}</h2>
              {d.texto && <p className="visor__texto">{d.texto}</p>}
            </div>
            <button type="button" className="visor__cerrar" onClick={cerrar} aria-label="Cerrar">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>
          <div className="visor__escena"
            onTouchStart={(e) => { toque.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (toque.current == null || n < 2) return;
              const dx = e.changedTouches[0].clientX - toque.current; toque.current = null;
              if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
            }}>
            <figure className="visor__foto" key={i}>
              <img src={f.src} alt={f.alt} />
              {f.etiqueta && <figcaption className="visor__etiqueta">{f.etiqueta}</figcaption>}
            </figure>
            {n > 1 && <>
              <button type="button" className="visor__flecha visor__flecha--ant" onClick={() => ir(-1)} aria-label="Foto anterior"><Flecha dir={-1} /></button>
              <button type="button" className="visor__flecha visor__flecha--sig" onClick={() => ir(1)} aria-label="Foto siguiente"><Flecha dir={1} /></button>
            </>}
          </div>
          {n > 1 && (
            <footer className="visor__pie">
              <span className="visor__cuenta" aria-live="polite"><b>{dos(i + 1)}</b> / {dos(n)}</span>
              <div className="visor__minis">
                {d.fotos.map((m, k) => (
                  <button key={k} type="button" className="visor__mini" aria-label={`Foto ${k + 1}${m.etiqueta ? ': ' + m.etiqueta : ''}`}
                    aria-current={k === i ? 'true' : undefined} onClick={() => setI(k)}>
                    <img src={m.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </footer>
          )}
        </div>
      )}
    </dialog>
  );
}
