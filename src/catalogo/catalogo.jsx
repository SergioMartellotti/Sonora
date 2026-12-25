import { createRoot } from 'react-dom/client';
import '@fontsource-variable/libre-baskerville';
import '@fontsource-variable/montserrat';
import '../app.css';
import './catalogo.css';
import { comparativa, lineas, marca, proceso } from '../content.js';
import { Copa, Logo } from '../sections/marca.jsx';
import Muestra from '../sections/Muestra.jsx';
import { unir } from '../sections/ui.jsx';

// El catálogo en PDF: seis hojas A4 con los textos de content.js. Lo que se cambia ahí, cambia acá.
const TOTAL = 6;
const pares = [0, 2, 4, 6].map((i) => lineas.items.slice(i, i + 2));
const arroba = `@${marca.instagram.split('/').filter(Boolean).pop()}`;

function Hoja({ n, children }) {
  return (
    <section className="hoja">
      <header className="hoja__arriba"><Logo /><span>Cocinas a medida</span></header>
      {children}
      <footer className="hoja__abajo"><span>WhatsApp {marca.telefono}</span><span>{n} de {TOTAL}</span></footer>
    </section>
  );
}

function Linea({ l }) {
  return (
    <article className="cat-linea">
      <div className="cat-linea__muestras">
        {l.foto && <img src={l.foto.srcSet.split(' ').at(-2)} alt="" style={{ objectPosition: l.foto.pos }} />}
        {l.muestras.map(([nombre, tono, tipo]) => <Muestra key={nombre} nombre={nombre} tono={tono} tipo={tipo} />)}
      </div>
      <div className="cat-linea__cuerpo">
        <div>
          <h2>{unir(l.nombre)}</h2>
          <p className="cat-linea__perfil">{l.perfil}</p>
          <p>{l.texto}</p>
        </div>
        <dl>
          <div><dt>Apertura</dt><dd>{l.apertura}.</dd></div>
          {l.materiales.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </article>
  );
}

function Catalogo() {
  return (
    <>
      <section className="hoja tapa">
        <Logo />
        <h1>Cocinas a medida</h1>
        <p>En melamina y laqueados. Ocho líneas con placas Faplac y Egger, para elegir por estilo, por material y por cómo se abren.</p>
        <div className="tapa__foto"><Copa /><img src={lineas.items[0].foto.srcSet.split(' ').at(-2)} alt="" /></div>
      </section>
      {pares.map((par, i) => <Hoja key={par[0].id} n={i + 2}>{par.map((l) => <Linea key={l.id} l={l} />)}</Hoja>)}
      <Hoja n={TOTAL}>
        <h2 className="cat-titulo">Las ocho líneas</h2>
        <table className="cat-tabla">
          <thead><tr>{comparativa.columnas.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>{lineas.items.map((l) => <tr key={l.id}><th>{l.corto}</th><td>{l.apertura}</td><td>{l.acabado}</td></tr>)}</tbody>
        </table>
        <h2 className="cat-titulo">{proceso.titulo}</h2>
        <ol className="cat-pasos">{proceso.pasos.map((p, i) => <li key={p.titulo}><span>{i + 1}</span><h3>{p.titulo}</h3><p>{p.texto}</p></li>)}</ol>
        <div className="cat-contacto">
          <Copa />
          <h2>Pedí tu presupuesto sin costo</h2>
          <p>Mandanos las medidas aproximadas y una foto del lugar.</p>
          <dl>
            <div><dt>WhatsApp</dt><dd>{marca.telefono}</dd></div>
            <div><dt>Instagram</dt><dd>{arroba}</dd></div>
            <div><dt>Mail</dt><dd>{marca.email}</dd></div>
            <div><dt>Taller</dt><dd>{marca.zona}</dd></div>
          </dl>
        </div>
        <p className="cat-nota">{lineas.nota}</p>
      </Hoja>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Catalogo />);
