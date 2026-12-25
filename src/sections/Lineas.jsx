import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { catalogo, lineas } from '../content.js';
import { href, usarAncla } from '../rutas.js';
import { usarMedia } from '../usarMedia.js';
import { BotonWhatsapp, Encabezado, Foto, IconoBajar } from './ui.jsx';
import Muestra from './Muestra.jsx';

// ['Alta resistencia', 'Ergonomía'] => 'Alta resistencia, ergonomía.'
const enFrase = (lista) => `${lista.map((t, i) => (i ? t[0].toLowerCase() + t.slice(1) : t)).join(', ')}.`;

function Ficha({ l }) {
  return (
    <>
      <div className="linea__muestras">
        {l.foto && <div className="linea__foto"><Foto f={l.foto} sizes="(min-width: 960px) 300px, 90vw" /></div>}
        {l.muestras.map(([nombre, tono, tipo]) => <Muestra key={nombre} nombre={nombre} tono={tono} tipo={tipo} />)}
      </div>
      <div className="linea__cuerpo">
        <div>
          <p className="linea__nombre">{l.nombre}</p>
          <p className="linea__resumen">{l.perfil}</p>
          <p>{l.texto}</p>
        </div>
        <dl className="datos">
          <div><dt>Apertura</dt><dd>{l.apertura}</dd></div>
          {l.materiales.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <div className="linea__pie">
        <BotonWhatsapp texto={lineas.accion} estilo="contorno" mensaje={`Hola Sonora, quiero consultar por una cocina de la línea ${l.corto}`} />
        <p className="etiquetas">{enFrase(l.etiquetas)}</p>
      </div>
    </>
  );
}

// Líneas de cocina del catálogo. En la compu, la lista a la izquierda y la ficha elegida a la derecha;
// en el celular, cada ficha se abre debajo de su nombre.
export default function Lineas({ principal }) {
  const [elegida, setElegida] = useState(0);
  const lista = useRef(null);
  const Titulo = principal ? 'h2' : 'h3';
  const enCompu = usarMedia('(min-width: 960px)');
  const abierta = enCompu ? Math.max(elegida, 0) : elegida;   // en la compu siempre hay una a la vista
  const antes = useRef(null);

  const elegir = (k, e) => {
    antes.current = { boton: e.currentTarget, y: e.currentTarget.getBoundingClientRect().top };
    const nueva = !enCompu && k === abierta ? -1 : k;
    setElegida(nueva);
    // La dirección queda con la línea elegida, para poder compartirla.
    history.replaceState(history.state, '', nueva < 0 ? location.pathname : `#${lineas.items[nueva].id}`);
  };
  // Con un link a una línea, se abre y se lleva a la vista: en la compu el fichero entero, en el celular su renglón.
  usarAncla((parte, llevar) => {
    const k = lineas.items.findIndex((l) => l.id === parte);
    if (k < 0) return;
    const y = window.scrollY;
    requestAnimationFrame(() => {
      // Primero se abre y después se mide: en el celular, al cerrarse la de arriba, todo lo demás sube.
      flushSync(() => setElegida(k));
      const boton = lista.current?.children[k].querySelector('.linea');
      if (!boton) return;
      const destino = matchMedia('(min-width: 960px)').matches ? lista.current.closest('section') : boton;
      if (llevar) destino.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: y, behavior: 'instant' });
    });
  });
  // En el celular, la ficha que se cierra más arriba correría la página: se compensa para que lo tocado no se mueva.
  useLayoutEffect(() => {
    if (!antes.current) return;
    const { boton, y } = antes.current;
    antes.current = null;
    const corrimiento = boton.getBoundingClientRect().top - y;
    if (Math.abs(corrimiento) > 1) window.scrollBy({ top: corrimiento, behavior: 'instant' });
  }, [elegida]);

  return (
    <section className="seccion fondo-crema" id="lineas" aria-labelledby="lineas-h">
      <div className="ancho lineas">
        <Encabezado principal={principal} id="lineas-h" titulo={lineas.titulo} bajada={lineas.bajada} />
        <ul className="lineas__lista" role="list" ref={lista}>
          {lineas.items.map((l, k) => (
            <li key={l.corto} className={k === abierta ? 'is-abierta' : ''}>
              <Titulo className="linea__titulo">
                <button type="button" className="linea" id={`linea-b${k}`} aria-expanded={k === abierta} aria-controls={`linea-${k}`}
                  onClick={(e) => elegir(k, e)}>
                  <span className="linea__corto">{l.corto}</span>
                  <span className="linea__perfil">{l.perfil}</span>
                </button>
              </Titulo>
              <div className="linea__ficha" id={`linea-${k}`} role="region" aria-labelledby={`linea-b${k}`}><Ficha l={l} /></div>
            </li>
          ))}
        </ul>
        <div className="lineas__pie">
          <p>{lineas.nota}</p>
          {/* en su página, el catálogo para llevarse; en el inicio, el link a su página */}
          {principal
            ? <a className="enlace" href={catalogo.archivo} download><IconoBajar />{catalogo.accion}</a>
            : <a className="enlace" href={href('cocinas')}>{lineas.mas}</a>}
        </div>
      </div>
    </section>
  );
}
