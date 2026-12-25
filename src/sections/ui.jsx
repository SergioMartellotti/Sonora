import { marca, linkWhatsapp } from '../content.js';

// En los títulos, «a», «de» o «en» no quedan solas al final de un renglón: van pegadas a la palabra que sigue.
// Y la barra de «Nórdico / escandinavo» no empieza un renglón.
const CORTAS = /(^|\s)(a|al|con|de|del|el|en|la|las|lo|los|no|para|por|que|se|sin|sino|su|tu|un|una)\s/gi;
export const unir = (t) => t.replace(CORTAS, '$1$2\u00a0').replace(/ \//g, '\u00a0/');

// Ícono de WhatsApp, de Bootstrap Icons (licencia MIT).
export function IconoWhatsapp() {
  return (
    <svg className="glifo" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
    </svg>
  );
}

export function IconoBajar() {
  return (
    <svg className="glifo" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
    </svg>
  );
}

// El link a WhatsApp, siempre con un mensaje ya escrito.
// estilo: 'lleno' (el principal), 'contorno', o 'claro' para los fondos verdes.
export function BotonWhatsapp({ texto = marca.accion, mensaje, estilo = 'lleno', className = '' }) {
  return (
    <a className={`boton boton--${estilo} ${className}`} href={linkWhatsapp(mensaje)} target="_blank" rel="noopener">
      <IconoWhatsapp />{texto}
    </a>
  );
}

// Una foto de content.js. sizes: el ancho con que se ve, para que el navegador elija el archivo justo.
// prioridad: la foto principal de la portada. carga: 'eager' para las chicas que también se ven al entrar.
export function Foto({ f, sizes = '100vw', className = '', prioridad = false, carga = 'lazy' }) {
  return (
    <img className={`foto ${className}`} src={f.src} srcSet={f.srcSet} sizes={sizes} width={f.ancho} height={f.alto} alt={f.alt}
      style={{ '--pos': f.pos, '--pos-movil': f.posMovil }} loading={prioridad ? 'eager' : carga}
      fetchPriority={prioridad ? 'high' : undefined} decoding="async" />
  );
}

// El título de una sección, con su bajada. principal: es la primera de una página y lleva el título de la página (h1).
export function Encabezado({ id, titulo, bajada, principal = false, className = '', children }) {
  const H = principal ? 'h1' : 'h2';
  return (
    <header className={`encabezado entra ${principal ? 'encabezado--principal' : ''} ${className}`}>
      <H id={id}>{unir(titulo)}</H>
      {bajada && <p className={principal ? 'bajada' : undefined}>{bajada}</p>}
      {children}
    </header>
  );
}

// La línea fina corrida detrás de una foto. lado: hacia dónde asoma.
export function Marco({ lado = 'derecha', className = '', children }) {
  return (
    <div className={`marco marco--${lado} ${className}`}>
      <span className="marco__linea entra-linea" aria-hidden="true" />
      {children}
    </div>
  );
}

// Flechas para pasar de una cosa a otra, con la cuenta en el medio. que: 'Foto', 'Trabajo'…
export function Flechas({ i, total, ir, que, className = '' }) {
  return (
    <div className={`flechas ${className}`}>
      <button type="button" className="flecha" onClick={() => ir(-1)} aria-label={`${que} anterior`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
      </button>
      <span className="flechas__cuenta">{i + 1} de {total}</span>
      <button type="button" className="flecha" onClick={() => ir(1)} aria-label={`${que} siguiente`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" /></svg>
      </button>
    </div>
  );
}
