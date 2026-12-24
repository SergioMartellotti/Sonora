import { cultural } from '../content.js';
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

// Sonora Cultural, la noche mensual en el taller. Tiene su propia estética, la de sus afiches:
// papel, Bree Serif, petróleo y un marco amarillo con tres fotos.
export default function Cultural() {
  const [grande, ...chicas] = cultural.fotos;
  const fechas = cultural.proxima ? [cultural.proxima] : cultural.ultimas;
  return (
    <section className="seccion cultural" id="cultural" aria-labelledby="cultural-h">
      <div className="ancho cultural__fila">
        <div className="cultural__texto">
          <div className="cultural__marca entra">
            <img src={cultural.logo} alt="" width="134" height="106" loading="lazy" />
            <p><FirmaCultural /><span className="solo-lector">Sonora</span> Carpintería Cultural</p>
          </div>
          <header className="encabezado entra">
            <h2 id="cultural-h">{unir(cultural.titulo)}</h2>
            <p>{cultural.texto}</p>
          </header>
          <ul className="cultural__ejes entra" role="list">{cultural.ejes.map((e) => <li key={e}>{e}</li>)}</ul>
          <div className="entra">
            <h3>{cultural.proxima ? 'Próxima fecha' : 'Últimas noches'}</h3>
            <ul role="list">{fechas.map((f) => <Fecha key={f.fecha} f={f} />)}</ul>
          </div>
          <a className="boton entra" href={cultural.instagram} target="_blank" rel="noopener">{cultural.accion}</a>
        </div>
        <div className="cultural__cuadro entra-foto">
          <figure className="cultural__grande"><Foto f={grande} sizes="(min-width: 960px) 600px, 90vw" /></figure>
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
