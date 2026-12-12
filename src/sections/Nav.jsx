import { useState } from 'react';
import { marca } from '../content.js';
import { BotonWhatsapp } from './ui.jsx';

export default function Nav({ links }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <header className={`nav ${abierto ? 'is-open' : ''}`}>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Saltar al contenido</a>
        <a className="nav__logo logo-sonora" href="#top"><img src={marca.logo} alt="" width="40" height="32" /><img className="logo-sonora__palabra" src={marca.logoPalabra} alt="sonora" width="92" height="26" /></a>
        <nav className="nav__links" aria-label="Principal" onClick={() => setAbierto(false)}>
          {links.map((l) => (
            <div className="nav__item" key={l.id}><a className="nav__link" href={`#${l.id}`}>{l.texto}</a></div>
          ))}
        </nav>
        <div className="nav__actions"><BotonWhatsapp flecha={false} /></div>
        <button className="nav__toggle" type="button" aria-expanded={abierto} aria-label="Menú" onClick={() => setAbierto(!abierto)}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
