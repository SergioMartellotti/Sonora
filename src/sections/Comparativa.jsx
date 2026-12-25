import { comparativa, lineas } from '../content.js';
import { href } from '../rutas.js';
import { Encabezado } from './ui.jsx';

// Las ocho líneas en una tabla: cómo se abre cada una y qué terminaciones lleva. El nombre abre su ficha.
export default function Comparativa({ principal }) {
  const [linea, abre, terminaciones] = comparativa.columnas;
  return (
    <section className="seccion fondo-papel" id="comparativa" aria-labelledby="comparativa-h">
      <div className="ancho">
        <Encabezado principal={principal} id="comparativa-h" titulo={comparativa.titulo} className="encabezado--fila">
          <a className="enlace" href={href('trabajos', 'cocinas')}>{comparativa.accion}</a>
        </Encabezado>
        <table className="comparativa entra">
          <thead><tr><th scope="col">{linea}</th><th scope="col">{abre}</th><th scope="col">{terminaciones}</th></tr></thead>
          <tbody>
            {lineas.items.map((l) => (
              <tr key={l.id}>
                <th scope="row"><a href={href('cocinas', l.id)}>{l.corto}</a></th>
                <td data-que={abre}>{l.apertura}</td>
                <td data-que={terminaciones}>{l.acabado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
