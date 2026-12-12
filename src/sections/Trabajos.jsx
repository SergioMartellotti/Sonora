import { useState } from 'react';
import { trabajos } from '../content.js';
import { Foto } from './ui.jsx';
import { abrirVisor } from './Visor.jsx';

// Al tocar un trabajo se abren sus fotos en el visor.
const verFotos = (t) => abrirVisor({ antetitulo: t.categoria, titulo: t.titulo, texto: t.detalle, fotos: t.galeria || [t] });

function BotonFotos({ t, children, className = '' }) {
  const n = (t.galeria || [t]).length;
  return (
    <button type="button" className={`abrir-fotos ${className}`} onClick={() => verFotos(t)}
      aria-label={`Ver ${n === 1 ? 'la foto' : `las ${n} fotos`} de ${t.titulo}`}>
      {children}
      <span className="abrir-fotos__pista" aria-hidden="true">{n > 1 ? `Ver ${n} fotos` : 'Ver foto'}</span>
    </button>
  );
}

function Tile({ t, vertical }) {
  return (
    <article className={`tile span-4 ${vertical ? 'tile--portrait' : ''}`}>
      <div className="tile__media"><BotonFotos t={t}><Foto f={t} /></BotonFotos></div>
      <div className="tile__head"><h3>{t.titulo}</h3></div>
      <p className="tile__facts">{t.detalle}</p>
    </article>
  );
}

function Encabezado() {
  return (
    <div className="section-head">
      <h2 id="trabajos-h">{trabajos.titulo} <span className="muted">{trabajos.tituloGris}</span></h2>
    </div>
  );
}

// Variante "grilla": dos filas de tres, una apaisada y otra vertical.
function Grilla() {
  const apaisadas = trabajos.items.filter((t) => t.ancho === 'apaisada');
  const verticales = trabajos.items.filter((t) => t.ancho === 'vertical');
  return (
    <section className="section g2" id="trabajos" aria-labelledby="trabajos-h">
      <div className="wrap">
        <div className="group">
          <Encabezado />
          <div className="grid">{apaisadas.map((t) => <Tile key={t.id} t={t} />)}</div>
        </div>
        <div className="grid">{verticales.map((t) => <Tile key={t.id} t={t} vertical />)}</div>
      </div>
    </section>
  );
}

// Variante "muro": todas las fotos pegadas, el nombre aparece al pasar el mouse.
function Muro() {
  return (
    <section className="section" id="trabajos" aria-labelledby="trabajos-h">
      <div className="wrap">
        <Encabezado />
        <div className="muro">
          {trabajos.items.map((t) => (
            <figure key={t.id} className={`muro__item muro__item--${t.ancho} m-zoom`}>
              <BotonFotos t={t}><Foto f={t} /></BotonFotos>
              <figcaption className="muro__nombre">{t.titulo}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// Variante "filtros": botones por categoría para ver solo cocinas, placares, etc.
function ConFiltros() {
  const categorias = ['Todos', ...new Set(trabajos.items.map((t) => t.categoria))];
  const [cat, setCat] = useState('Todos');
  const visibles = trabajos.items.filter((t) => cat === 'Todos' || t.categoria === cat);
  return (
    <section className="section" id="trabajos" aria-labelledby="trabajos-h" style={{ '--h': 2 }}>
      <div className="wrap">
        <Encabezado />
        <div className="filtros" role="group" aria-label="Filtrar trabajos">
          {categorias.map((c) => (
            <button key={c} type="button" className="filtro" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div className="grid filtrados" key={cat}>{visibles.map((t, i) => <div key={t.id} className="span-4 filtrado" style={{ '--i': i }}><Tile t={t} /></div>)}</div>
      </div>
    </section>
  );
}

export default function Trabajos({ variante }) {
  if (variante === 'muro') return <Muro />;
  if (variante === 'filtros') return <ConFiltros />;
  return <Grilla />;
}
