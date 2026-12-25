import { cultural } from '../content.js';
import { Encabezado, Foto, unir } from './ui.jsx';
import { abrirVisor } from './Visor.jsx';

// Las últimas noches de Sonora Cultural, con su afiche. Al tocarlo se ve completo.
export default function Noches({ principal }) {
  return (
    <section className="seccion cultural cultural--noches" id="noches" aria-labelledby="noches-h">
      <div className="ancho">
        <Encabezado principal={principal} id="noches-h" titulo={cultural.noches.titulo} />
        <ul className="noches" role="list">
          {cultural.noches.items.map((n) => (
            <li key={n.artista} className="noche">
              <button type="button" className="noche__afiche entra-foto" aria-label={`Ver el afiche de ${n.artista}`}
                onClick={() => abrirVisor({ titulo: n.artista, texto: `${n.fecha}. ${n.detalle}`, fotos: [n.afiche], accion: cultural.comoEs.accion, mensaje: cultural.comoEs.mensaje })}>
                <Foto f={n.afiche} sizes="(min-width: 960px) 260px, 40vw" />
              </button>
              <div className="entra">
                <p className="cultural__dia">{n.fecha}</p>
                <h3>{unir(n.artista)}</h3>
                <p>{n.detalle}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
