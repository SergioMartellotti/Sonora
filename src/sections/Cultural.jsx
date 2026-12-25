import { cultural, linkWhatsapp } from '../content.js';
import { href } from '../rutas.js';
import { Foto, unir } from './ui.jsx';
import { FirmaCultural } from './marca.jsx';

// Una noche en la lista de fechas.
function Fecha({ f }) {
  return (
    <li className="cultural__fecha">
      <span className="cultural__dia">{f.fecha}</span>
      <span><strong>{f.artista}</strong>{f.detalle}{f.hora && `. ${f.hora}, entrada ${f.entrada}`}</span>
    </li>
  );
}

function Fechas() {
  const fechas = cultural.proxima ? [cultural.proxima] : cultural.ultimas;
  return (
    <div className="entra">
      <h3>{cultural.proxima ? 'Próxima fecha' : 'Últimas noches'}</h3>
      <ul role="list">{fechas.map((f) => <Fecha key={f.fecha} f={f} />)}</ul>
    </div>
  );
}

// En su página, en lugar de las últimas fechas (que están más abajo, con los afiches) se cuenta cómo es una noche.
function ComoEs() {
  return (
    <div className="entra">
      <h2 className="cultural__como">{cultural.comoEs.titulo}</h2>
      <dl>{cultural.comoEs.datos.map(([k, v]) => <div key={k} className="cultural__fecha"><dt className="cultural__dia">{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  );
}

// Sonora Cultural, la noche mensual en el taller. Tiene su propia estética, la de sus afiches:
// papel, Bree Serif, petróleo y un marco amarillo con tres fotos. principal: es la primera de su propia página.
export default function Cultural({ principal }) {
  const [grande, ...chicas] = cultural.fotos;
  const H = principal ? 'h1' : 'h2';
  return (
    <section className="seccion cultural" id="cultural" aria-labelledby="cultural-h">
      <div className="ancho cultural__fila">
        <div className="cultural__texto">
          <div className="cultural__marca entra">
            <img src={cultural.logo} alt="" width="134" height="106" loading={principal ? 'eager' : 'lazy'} />
            <p><FirmaCultural /><span className="solo-lector">Sonora</span> Carpintería Cultural</p>
          </div>
          <header className="encabezado entra">
            <H id="cultural-h">{unir(cultural.titulo)}</H>
            <p>{cultural.texto}</p>
          </header>
          <ul className="cultural__ejes entra" role="list">{cultural.ejes.map((e) => <li key={e}>{e}</li>)}</ul>
          {principal && !cultural.proxima ? <ComoEs /> : <Fechas />}
          <div className="cultural__acciones entra">
            <a className="boton" href={cultural.instagram} target="_blank" rel="noopener">{cultural.accion}</a>
            {principal
              ? <a className="enlace" href={linkWhatsapp(cultural.comoEs.mensaje)} target="_blank" rel="noopener">{cultural.comoEs.accion}</a>
              : <a className="enlace" href={href('cultural')}>{cultural.mas}</a>}
          </div>
        </div>
        <div className="cultural__cuadro entra-foto">
          <figure className="cultural__grande"><Foto f={grande} sizes="(min-width: 960px) 600px, 90vw" carga={principal ? 'eager' : 'lazy'} /></figure>
          {chicas.map((f) => (
            <figure key={f.src}>
              <Foto f={f} sizes="(min-width: 960px) 300px, 45vw" />
              {f.credito && <figcaption>{f.credito}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
