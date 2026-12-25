import { useEffect, useRef, useState } from 'react';
import { marca } from '../content.js';
import { paginas } from '../paginas.js';
import { href } from '../rutas.js';
import { Logo } from './marca.jsx';
import { BotonWhatsapp } from './ui.jsx';

export default function Nav({ pagina }) {
  const [abierto, setAbierto] = useState(false);
  const barra = useRef(null);
  const boton = useRef(null);

  // El menú del celular se cierra con Esc o tocando afuera.
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e) => { if (e.key === 'Escape') { setAbierto(false); boton.current.focus(); } };
    const afuera = (e) => { if (!barra.current.contains(e.target)) setAbierto(false); };
    document.addEventListener('keydown', tecla);
    document.addEventListener('pointerdown', afuera);
    return () => { document.removeEventListener('keydown', tecla); document.removeEventListener('pointerdown', afuera); };
  }, [abierto]);
  useEffect(() => setAbierto(false), [pagina]);

  return (
    <header className={`barra barra--${pagina} ${abierto ? 'is-abierta' : ''}`} ref={barra}>
      <div className="ancho barra__fila">
        <a className="barra__logo" href={href('inicio')} aria-label={`${marca.nombre}, ir al inicio`}><Logo /></a>
        <nav className="barra__menu" id="menu" aria-label="Páginas">
          <ul role="list">
            {Object.entries(paginas).map(([id, p]) => (
              <li key={id}>
                <a className="barra__link" href={href(id)} aria-current={pagina === id ? 'page' : undefined}
                  onClick={() => setAbierto(false)}>{p.menu}</a>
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
