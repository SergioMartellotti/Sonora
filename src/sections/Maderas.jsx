import { maderas } from '../content.js';
import { Encabezado } from './ui.jsx';
import Muestra from './Muestra.jsx';

// "Terminaciones": una placa por terminación y dónde se usa.
export default function Maderas({ principal }) {
  return (
    <section className="seccion fondo-papel" id="maderas" aria-labelledby="maderas-h">
      <div className="ancho">
        <Encabezado principal={principal} id="maderas-h" titulo={maderas.titulo} bajada={maderas.bajada} />
        <div className="terminaciones entra">
          {maderas.items.map((m) => <Muestra key={m.nombre} nombre={<strong>{m.nombre}</strong>} tono={m.tono} tipo={m.tipo}>{m.uso}</Muestra>)}
        </div>
      </div>
    </section>
  );
}
