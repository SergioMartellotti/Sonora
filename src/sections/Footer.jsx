import { marca, pie } from '../content.js';
import { paginas } from '../paginas.js';
import { href } from '../rutas.js';
import { Copa, Logo } from './marca.jsx';
import Datos from './Datos.jsx';

export default function Footer({ pagina }) {
  return (
    <footer className="pie">
      <Copa className="copa--pie entra-copa" key={pagina} />
      <div className="ancho">
        <div className="pie__marca">
          <a href={href('inicio')} aria-label={`${marca.nombre}, ir al inicio`}><Logo /></a>
          <p>{marca.lema}</p>
        </div>
        <Datos />
        <nav aria-label="Páginas, al pie">
          <ul role="list">
            {Object.entries(paginas).map(([id, p]) => (
              <li key={id}><a href={href(id)} aria-current={pagina === id ? 'page' : undefined}>{p.menu}</a></li>
            ))}
          </ul>
        </nav>
        <p className="pie__legal">© {marca.nombreCompleto}. {pie.creditos}</p>
      </div>
    </footer>
  );
}
