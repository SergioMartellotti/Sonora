import { productos, linkWhatsapp } from '../content.js';

// Productos con la marca (buzos, mate, regla, kit del taller). Las imágenes son las piezas del nuevo sistema gráfico.
export default function Productos() {
  return (
    <section className="section productos" id="productos" aria-labelledby="productos-h">
      <div className="wrap">
        <div className="section-head">
          <p className="t-label">{productos.antetitulo}</p>
          <h2 id="productos-h">{productos.titulo}</h2>
          <p>{productos.bajada}</p>
        </div>
        <div className="grid">
          {productos.items.map((p) => (
            <article key={p.nombre} className="producto span-3">
              <div className={`producto__img ${p.contener ? 'producto__img--contener' : ''}`}><img src={p.src} alt={p.alt} loading="lazy" /></div>
              <h3>{p.nombre}</h3>
              <p>{p.detalle}</p>
            </article>
          ))}
        </div>
        <a className="btn btn--secondary productos__cta" href={linkWhatsapp(productos.mensaje)} target="_blank" rel="noopener">{productos.accion}</a>
      </div>
    </section>
  );
}
