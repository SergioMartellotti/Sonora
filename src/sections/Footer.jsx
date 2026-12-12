import { marca, cierre, cultural } from '../content.js';
import { BotonWhatsapp } from './ui.jsx';

export default function Footer({ links }) {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta cierre-banda">
          <img className="hojas-deco hojas-deco--der" src={marca.hojas} alt="" aria-hidden="true" />
          <div className="section-head"><h2 id="close-h">{cierre.titulo}</h2><p>{cierre.bajada}</p></div>
          <BotonWhatsapp grande />
          <dl className="cierre-datos">
            <div><dt>WhatsApp directo</dt><dd>{marca.telefono}</dd></div>
            <div><dt>Instagram</dt><dd><a href={marca.instagram} target="_blank" rel="noopener">@sonora.diseno</a></dd></div>
            <div><dt>Mail</dt><dd><a href={`mailto:${marca.email}`}>{marca.email}</a></dd></div>
            <div><dt>Taller</dt><dd>{marca.zona}</dd></div>
          </dl>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo logo-sonora" href="#top"><img src={marca.logo} alt="" width="40" height="32" /><img className="logo-sonora__palabra" src={marca.logoPalabra} alt="sonora" width="92" height="26" /></a>
              <p className="footer__lede">{marca.lema}</p>
              <p className="footer__lede">{marca.zona}</p>
            </div>
            <div className="span-3 start-6 footer__col">
              <h3>Instagram</h3>
              <ul>
                <li><a href={marca.instagram} target="_blank" rel="noopener">@sonora.diseno</a></li>
                <li><a href={cultural.instagram} target="_blank" rel="noopener">@culturalsonora</a></li>
              </ul>
            </div>
            <div className="span-4 start-9 footer__col">
              <h3>Secciones</h3>
              <ul>{links.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.texto}</a></li>)}</ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {new Date().getFullYear()} {marca.nombreCompleto}</span>
            <span className="credits">{cierre.creditos}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
