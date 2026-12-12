import { marca, linkWhatsapp } from '../content.js';

export function Flecha() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

// El botón principal: siempre el mismo texto y el mismo destino.
export function BotonWhatsapp({ grande = false, flecha = true, className = '' }) {
  return (
    <a className={`btn btn--primary ${grande ? 'btn--xl btn--wide' : ''} ${className}`} href={linkWhatsapp()} target="_blank" rel="noopener">
      {marca.accion}{flecha && <Flecha />}
    </a>
  );
}

// Una foto con versión opcional para celular y punto de recorte propio.
// f: { src, alt, srcSet?, sizes?, srcMovil?, pos?, posMovil? }  (pos: 'x% y%', qué parte de la foto queda a la vista)
export function Foto({ f, className = '', eager = false, ancho, alto }) {
  const estilo = {};
  // --ly-pos y --ly-pos-phone son las del kit (portada); --pos y --pos-m, las de esta página
  if (f.pos) { estilo['--pos'] = f.pos; estilo['--ly-pos'] = f.pos; }
  if (f.posMovil) { estilo['--pos-m'] = f.posMovil; estilo['--ly-pos-phone'] = f.posMovil; }
  const img = (
    <img className={`foto ${className}`} src={f.src} srcSet={f.srcSet} sizes={f.sizes} alt={f.alt} width={ancho} height={alto} style={estilo}
      loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
  );
  if (!f.srcMovil) return img;
  return (
    <picture className="foto-pic">
      <source media="(max-width: 639px)" srcSet={f.srcMovil} />
      {img}
    </picture>
  );
}

// Marco: una línea fina desplazada detrás de la foto (no la encuadra: queda corrida abajo a la derecha).
export function Marco({ children, className = '', lado = 'derecha' }) {
  return <div className={`marco marco--${lado} ${className}`}>{children}</div>;
}
