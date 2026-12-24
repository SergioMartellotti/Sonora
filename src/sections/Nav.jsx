import { useEffect, useRef, useState } from 'react';
import { marca } from '../content.js';
import { usarSeccionActual } from '../seccionActual.js';
import { Logo } from './marca.jsx';
import { BotonWhatsapp } from './ui.jsx';

export default function Nav({ links }) {
  const [abierto, setAbierto] = useState(false);
  const barra = useRef(null);
  const boton = useRef(null);
  const actual = usarSeccionActual(links.map((l) => l.id).join());

  // El menú del celular se cierra con Esc o tocando afuera.
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e) => { if (e.key === 'Escape') { setAbierto(false); boton.current.focus(); } };
    const afuera = (e) => { if (!barra.current.contains(e.target)) setAbierto(false); };
    document.addEventListener('keydown', tecla);
    document.addEventListener('pointerdown', afuera);
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('pointerdown', afuera); };
  }, [abierto]);

  return (
    <header className={`barra ${abierto ? 'is-abierta' : ''} ${links.length > 8 ? 'barra--larga' : ''}`} ref={barra}>
      <div className="ancho barra__fila">
        <a className="barra__logo" href="#top" aria-label={`${marca.nombre}, volver al inicio`}><Logo /></a>
        <nav className="barra__menu" id="menu" aria-label="Secciones">
          <ul role="list">
            {links.map((l) => (
              <li key={l.id}>
                <a className="barra__link" href={`#${l.id}`} aria-current={actual === l.id ? 'location' : undefined}
                  onClick={() => setAbierto(false)}>{l.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
        <BotonWhatsapp texto="WhatsApp" estilo="contorno" className="barra__accion" />
        <button className="barra__boton" type="button" ref={boton} aria-expanded={abierto} aria-controls="menu"
          aria-label={abierto ? 'Cerrar el menú' : 'Abrir el menú'} onClick={() => setAbierto(!abierto)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
