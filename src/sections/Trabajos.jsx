import { useState } from 'react';
import { frase, linkWhatsapp, trabajos } from '../content.js';
import { BotonWhatsapp, Encabezado, Foto, unir } from './ui.jsx';
import { Icono } from './iconos.jsx';
import { Copa } from './marca.jsx';
import { abrirVisor } from './Visor.jsx';

// Al tocar un trabajo se abren sus fotos en el visor.
const verFotos = (t) => abrirVisor({
  titulo: t.titulo, texto: t.detalle, fotos: t.galeria,
  mensaje: `Hola Sonora, vi en la web "${t.titulo}" y quiero consultar por algo parecido`,
});

function Trabajo({ t, ancha = false, carga }) {
  const n = t.galeria.length;
  return (
    <article className={`trabajo ${ancha ? 'trabajo--ancha' : ''}`}>
      <button type="button" className="trabajo__foto entra-foto" onClick={() => verFotos(t)}
        aria-label={`Ver ${n === 1 ? 'la foto' : `las ${n} fotos`} de ${t.titulo}`}>
        <span className="trabajo__zoom"><Foto f={t.foto} sizes={ancha ? '(min-width: 960px) 590px, 100vw' : '(min-width: 960px) 285px, 50vw'} carga={carga} /></span>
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
function Invitacion({ cantidad, ancha = false }) {
  const resto = cantidad && { '--resto': 4 - (cantidad % 4), '--resto-movil': 2 - (cantidad % 2) };
  return (
    <div className={`invitacion entra ${ancha ? 'invitacion--ancha' : ''} ${resto ? 'invitacion--resto' : ''} ${resto && cantidad % 2 === 0 ? 'invitacion--fila' : ''}`} style={resto}>
      <Copa className="copa--invitacion entra-copa" />
      <p className="invitacion__titulo">{unir(trabajos.invitacion.titulo)}</p>
      <p>{trabajos.invitacion.texto}</p>
      <BotonWhatsapp texto="Escribir" estilo="claro" />
    </div>
  );
}

function Seccion({ principal, bajada = trabajos.bajada, children }) {
  return (
    <section className="seccion fondo-papel" id="trabajos" aria-labelledby="trabajos-h">
      <div className="ancho">
        <Encabezado principal={principal} id="trabajos-h" titulo={trabajos.titulo} bajada={bajada} />
        {children}
      </div>
    </section>
  );
}

// "tipos" (la elegida): una fila por tipo de mueble, con qué se hace a la izquierda y sus trabajos al lado.
// En la última hay un solo trabajo: el cuadro verde completa las cuatro columnas.
function PorTipo({ principal }) {
  const deId = (id) => trabajos.items.find((t) => t.id === id);
  return (
    <Seccion principal={principal} bajada={principal ? frase.texto : trabajos.bajada}>
      <div className="trabajos__marco tipos">
        {trabajos.tipos.map((tipo, i) => (
          <section key={tipo.id} id={tipo.id} className="tipo" aria-labelledby={`${tipo.id}-h`}>
            <div className="tipo__texto entra">
              <div className="tipo__iconos">{[tipo.icono].flat().map((n) => <Icono key={n} nombre={n} />)}</div>
              <h2 id={`${tipo.id}-h`}>{unir(tipo.nombre)}</h2>
              <p>{tipo.linea}</p>
              <a className="enlace" href={linkWhatsapp(tipo.mensaje)} target="_blank" rel="noopener">{tipo.accion}</a>
            </div>
            {tipo.trabajos.map((id) => <Trabajo key={id} t={deId(id)} carga={i ? 'lazy' : 'eager'} />)}
            {tipo.invitacion && <Invitacion ancha />}
          </section>
        ))}
      </div>
    </Seccion>
  );
}

// "grilla": la primera cocina ocupa el doble y el resto va a la altura de las fotos verticales.
// "muro": lo mismo pero con las fotos pegadas y el nombre encima.
const TERMINADOS = trabajos.items.filter((t) => !t.aparte);

function Grilla({ principal, muro = false }) {
  return (
    <Seccion principal={principal}>
      <div className="trabajos__marco">
        <div className={`trabajos__grilla ${muro ? 'trabajos__grilla--muro' : ''}`}>
          {TERMINADOS.map((t) => <Trabajo key={t.id} t={t} ancha={t.ancha} />)}
          <Invitacion />
        </div>
      </div>
    </Seccion>
  );
}

// "filtros": botones por categoría para ver solo cocinas, placares, etc.
function ConFiltros({ principal }) {
  const categorias = ['Todos', ...new Set(TERMINADOS.map((t) => t.categoria))];
  const [cat, setCat] = useState('Todos');
  const seVe = (t) => cat === 'Todos' || t.categoria === cat;
  return (
    <Seccion principal={principal}>
      <div className="filtros" role="group" aria-label="Filtrar trabajos">
        {categorias.map((c) => (
          <button key={c} type="button" className="filtro" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="trabajos__marco">
        <div className="trabajos__grilla">
          {/* Se esconden en vez de sacarse: así las que ya aparecieron no vuelven a entrar. */}
          {TERMINADOS.map((t) => (
            <div key={t.id} className="trabajos__celda" hidden={!seVe(t)}><Trabajo t={t} /></div>
          ))}
          <Invitacion cantidad={TERMINADOS.filter(seVe).length} />
        </div>
      </div>
    </Seccion>
  );
}

export default function Trabajos({ variante, principal }) {
  if (variante === 'filtros') return <ConFiltros principal={principal} />;
  if (variante === 'grilla' || variante === 'muro') return <Grilla principal={principal} muro={variante === 'muro'} />;
  return <PorTipo principal={principal} />;
}
