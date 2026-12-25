import { useEffect, useRef, useState } from 'react';
import { usarDeslizar } from '../usarDeslizar.js';
import { BotonWhatsapp, Flechas, unir } from './ui.jsx';

// Visor de fotos: se abre encima de la página con las fotos de un trabajo o de un servicio.
// Cualquier componente lo abre con abrirVisor({ titulo, texto, fotos, mensaje, accion, inicio }). Las fotos son las de content.js.
// Se pasa de foto con las flechas, el teclado (← →), deslizando con el dedo o con las miniaturas. Esc lo cierra.
export function abrirVisor(datos) {
  window.dispatchEvent(new CustomEvent('visor:abrir', { detail: datos }));
}

export default function Visor() {
  const dialogo = useRef(null);
  const titulo = useRef(null);
  const [d, setD] = useState(null);
  const [i, setI] = useState(0);
  const n = d ? d.fotos.length : 0;
  const ir = (paso) => setI((x) => (x + paso + n) % n);
  const deslizar = usarDeslizar((paso) => n > 1 && ir(paso));

  useEffect(() => {
    const abrir = (e) => { setD(e.detail); setI(e.detail.inicio || 0); };
    window.addEventListener('visor:abrir', abrir);
    return () => window.removeEventListener('visor:abrir', abrir);
  }, []);
  // Al abrir, el foco va al título para que se lea de qué son las fotos. Al cerrar, vuelve solo al botón que lo abrió.
  useEffect(() => {
    if (!d || dialogo.current.open) return;
    dialogo.current.showModal();
    titulo.current.focus();
  }, [d]);

  const cerrar = () => dialogo.current.close();
  const f = d && d.fotos[i];

  return (
    <dialog ref={dialogo} className="visor" aria-labelledby="visor-h" onClose={() => setD(null)}
      onClick={(e) => { if (e.target === dialogo.current) cerrar(); }}
      onKeyDown={(e) => { if (n > 1 && e.key === 'ArrowRight') ir(1); if (n > 1 && e.key === 'ArrowLeft') ir(-1); }}>
      {d && (
        <div className="visor__caja">
          <figure className="visor__escena" {...deslizar}>
            <img key={f.src} src={f.src} srcSet={f.srcSet} sizes="(min-width: 760px) 520px, 100vw" width={f.ancho} height={f.alto} alt={f.alt} />
            {f.etiqueta && <figcaption>{f.etiqueta}</figcaption>}
          </figure>
          <div className="visor__lado">
            <h2 id="visor-h" ref={titulo} tabIndex={-1}>{unir(d.titulo)}</h2>
            {d.texto && <p>{d.texto}</p>}
            {n > 1 && (
              <>
                <Flechas i={i} total={n} ir={ir} que="Foto" />
                <div className="visor__minis">
                  {d.fotos.map((m, k) => (
                    <button key={m.src} type="button" aria-label={`Foto ${k + 1}: ${m.etiqueta || m.alt}`}
                      aria-current={k === i ? 'true' : undefined} onClick={() => setI(k)}>
                      <img src={m.src} alt="" width={m.ancho} height={m.alto} />
                    </button>
                  ))}
                </div>
              </>
            )}
            <BotonWhatsapp texto={d.accion || 'Consultar por algo así'} mensaje={d.mensaje} />
          </div>
          <button type="button" className="visor__cerrar" onClick={cerrar} aria-label="Cerrar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
