import { useState } from 'react';
import { trabajos } from '../content.js';
import { BotonWhatsapp, Encabezado, Foto, unir } from './ui.jsx';
import { Copa } from './marca.jsx';
import { abrirVisor } from './Visor.jsx';

// Al tocar un trabajo se abren sus fotos en el visor.
const verFotos = (t) => abrirVisor({
  titulo: t.titulo, texto: t.detalle, fotos: t.galeria,
  mensaje: `Hola Sonora, vi en la web "${t.titulo}" y quiero consultar por algo parecido`,
});

function Trabajo({ t, ancha = false }) {
  const n = t.galeria.length;
  return (
    <article className={`trabajo ${ancha ? 'trabajo--ancha' : ''}`}>
      <button type="button" className="trabajo__foto entra-foto" onClick={() => verFotos(t)}
        aria-label={`Ver ${n === 1 ? 'la foto' : `las ${n} fotos`} de ${t.titulo}`}>
        <span className="trabajo__zoom"><Foto f={t.foto} sizes={ancha ? '(min-width: 960px) 590px, 100vw' : '(min-width: 960px) 285px, 50vw'} /></span>
        {n > 1 && <span className="trabajo__cuenta" aria-hidden="true">{n} fotos</span>}
      </button>
      <div className="trabajo__texto entra">
        <h3>{unir(t.titulo)}</h3>
        <p>{t.detalle}</p>
      </div>
    </article>
  );
}

// El cuadro verde que completa la última fila e invita a escribir. Con filtros, el lugar que sobra cambia:
// cantidad es cuántas fotos se ven, en filas de cuatro (o de dos en el celular).
function Invitacion({ cantidad }) {
  const resto = cantidad && { '--resto': 4 - (cantidad % 4), '--resto-movil': 2 - (cantidad % 2) };
  return (
    <div className={`invitacion entra ${resto ? 'invitacion--resto' : ''} ${resto && cantidad % 2 === 0 ? 'invitacion--fila' : ''}`} style={resto}>
      <Copa className="copa--invitacion entra-copa" />
      <p className="invitacion__titulo">{unir(trabajos.invitacion.titulo)}</p>
      <p>{trabajos.invitacion.texto}</p>
      <BotonWhatsapp texto="Escribir" estilo="claro" />
    </div>
  );
}

function Seccion({ children }) {
  return (
    <section className="seccion fondo-papel" id="trabajos" aria-labelledby="trabajos-h">
      <div className="ancho">
        <Encabezado id="trabajos-h" titulo={trabajos.titulo} bajada={trabajos.bajada} />
        {children}
      </div>
    </section>
  );
}

// "grilla" (la elegida): la primera cocina ocupa el doble y el resto va a la altura de las fotos verticales.
// "muro": lo mismo pero con las fotos pegadas y el nombre encima.
function Grilla({ muro = false }) {
  return (
    <Seccion>
      <div className="trabajos__marco">
        <div className={`trabajos__grilla ${muro ? 'trabajos__grilla--muro' : ''}`}>
          {trabajos.items.map((t) => <Trabajo key={t.id} t={t} ancha={t.ancha} />)}
          <Invitacion />
        </div>
      </div>
    </Seccion>
  );
}

// "filtros": botones por categoría para ver solo cocinas, placares, etc.
function ConFiltros() {
  const categorias = ['Todos', ...new Set(trabajos.items.map((t) => t.categoria))];
  const [cat, setCat] = useState('Todos');
  const seVe = (t) => cat === 'Todos' || t.categoria === cat;
  return (
    <Seccion>
      <div className="filtros" role="group" aria-label="Filtrar trabajos">
        {categorias.map((c) => (
          <button key={c} type="button" className="filtro" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="trabajos__marco">
        <div className="trabajos__grilla">
          {/* Se esconden en vez de sacarse: así las que ya aparecieron no vuelven a entrar. */}
          {trabajos.items.map((t) => (
            <div key={t.id} className="trabajos__celda" hidden={!seVe(t)}><Trabajo t={t} /></div>
          ))}
          <Invitacion cantidad={trabajos.items.filter(seVe).length} />
        </div>
      </div>
    </Seccion>
  );
}

export default function Trabajos({ variante }) {
  if (variante === 'filtros') return <ConFiltros />;
  return <Grilla muro={variante === 'muro'} />;
}
