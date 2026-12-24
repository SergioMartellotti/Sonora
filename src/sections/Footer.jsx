import { marca, cierre, cultural } from '../content.js';
import { BotonWhatsapp, unir } from './ui.jsx';
import { Copa, Logo } from './marca.jsx';

export default function Footer({ links }) {
  return (
    <footer id="contacto">
      <section className="cierre" aria-labelledby="cierre-h">
        <Copa className="copa--cierre entra-copa" />
        <div className="ancho">
          <h2 id="cierre-h">{unir(cierre.titulo)}</h2>
          <p className="bajada">{cierre.bajada}</p>
          <div className="cierre__cta"><BotonWhatsapp estilo="claro" /></div>
          <dl className="cierre__datos">
            <div><dt>Teléfono</dt><dd><a href={`tel:+${marca.whatsapp}`}>{marca.telefono}</a></dd></div>
            <div><dt>Instagram</dt><dd><a href={marca.instagram} target="_blank" rel="noopener">@sonora.diseno</a></dd></div>
            <div><dt>Mail</dt><dd><a href={`mailto:${marca.email}`}>{marca.email}</a></dd></div>
            <div><dt>Taller</dt><dd>{marca.zona}</dd></div>
          </dl>
        </div>
      </section>
      <div className="pie">
        <div className="ancho">
          <div className="pie__marca">
            <a href="#top" aria-label={`${marca.nombre}, volver al inicio`}><Logo /></a>
            <p>{marca.lema}</p>
          </div>
          <nav aria-label="Secciones, al pie">
            <ul role="list">
              {links.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.texto}</a></li>)}
              <li><a href={cultural.instagram} target="_blank" rel="noopener">@culturalsonora</a></li>
            </ul>
          </nav>
          <p className="pie__legal">© {marca.nombreCompleto}. {cierre.creditos}</p>
        </div>
      </div>
    </footer>
  );
}
