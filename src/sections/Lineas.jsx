import { useRef, useState } from 'react';
import { lineas, linkWhatsapp } from '../content.js';

// Líneas de cocina, del catálogo de Sonora: una lista a la izquierda y la ficha de la línea elegida a la derecha.
export default function Lineas() {
  const [i, setI] = useState(0);
  const ficha = useRef(null);
  // En el celular la ficha queda debajo de la lista: al elegir una línea, la página baja hasta ella.
  const elegir = (k) => {
    setI(k);
    if (matchMedia('(max-width: 899px)').matches) {
      const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      requestAnimationFrame(() => ficha.current?.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' }));
    }
  };
  const l = lineas.items[i];
  const dos = (n) => String(n).padStart(2, '0');
  return (
    <section className="section lineas" id="lineas" aria-labelledby="lineas-h">
      <img className="hojas-deco hojas-deco--der" src={lineas.hojas} alt="" aria-hidden="true" />
      <div className="wrap">
        <div className="lineas__caja">
          <div className="lineas__lado">
          <div className="section-head lineas__head">
            <p className="t-label">{lineas.antetitulo}</p>
            <h2 id="lineas-h">{lineas.titulo}</h2>
            <p>{lineas.bajada}</p>
          </div>
          <div className="lineas__lista" role="tablist" aria-label="Líneas de cocina">
            {lineas.items.map((x, k) => (
              <button key={x.nombre} type="button" role="tab" aria-selected={k === i} aria-controls="linea-ficha"
                className="lineas__item" onClick={() => elegir(k)}>
                <span className="lineas__num">{dos(k + 1)}</span>
                <span className="lineas__nombre">{x.corto}</span>
                <span className="lineas__perfil">{x.perfil}</span>
              </button>
            ))}
          </div>
          </div>
          <article className="lineas__ficha" id="linea-ficha" role="tabpanel" key={i} ref={ficha}>
            {l.foto && (
              <div className="frame frame--photo lineas__foto"><img className="frame__img" src={l.foto.src} alt={l.foto.alt} loading="lazy" /></div>
            )}
            <p className="lineas__ante">Línea {dos(i + 1)}</p>
            <h3 className="lineas__titulo">{l.nombre}</h3>
            <p className="lineas__texto">{l.texto}</p>
            <div className="lineas__mat">
              <p className="lineas__mat-t">Materiales y terminaciones</p>
              <dl>{l.materiales.map(([k, v]) => <div key={k}><dt>{k}:</dt> <dd>{v}</dd></div>)}</dl>
            </div>
            <ul className="chips">{l.etiquetas.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="lineas__pie">
              <span className="lineas__apertura"><b>Apertura:</b> {l.apertura}</span>
              <a className="btn btn--secondary" href={linkWhatsapp(`Hola Sonora, quiero consultar por una cocina de la línea ${l.corto}`)} target="_blank" rel="noopener">Consultar por esta línea</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
