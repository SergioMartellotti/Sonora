import { productos, linkWhatsapp } from '../content.js';
import { Encabezado, Foto } from './ui.jsx';

const ANCHOS = { buzos: '(min-width: 960px) 680px, 95vw', kit: '(min-width: 960px) 620px, 95vw', regla: '(min-width: 960px) 520px, 95vw' };

// "chico" (la elegida): una franja con los tres objetos en una fila.
function Franja({ principal }) {
  return (
    <section className="seccion seccion--franja fondo-papel" id="productos" aria-labelledby="productos-h">
      <div className="ancho">
        <div className="franja entra">
          <Encabezado principal={principal} id="productos-h" titulo={productos.titulo} bajada={productos.bajada}>
            <a className="enlace" href={linkWhatsapp(productos.mensaje)} target="_blank" rel="noopener">{productos.accion}</a>
          </Encabezado>
          {productos.items.map((p) => <Foto key={p.id} f={p.foto} className={`franja__${p.id}`} sizes="(min-width: 960px) 300px, 70vw" />)}
        </div>
      </div>
    </section>
  );
}

// "grande": cada objeto con su nombre, recortado y apoyado directo sobre el fondo arena.
function Grande({ principal }) {
  return (
    <section className="seccion fondo-arena" id="productos" aria-labelledby="productos-h">
      <div className="ancho objetos">
        <div className="objetos__texto">
          <Encabezado principal={principal} id="productos-h" titulo={productos.titulo} bajada={productos.bajada} />
          <a className="enlace entra" href={linkWhatsapp(productos.mensaje)} target="_blank" rel="noopener">{productos.accion}</a>
        </div>
        {productos.items.map((p) => (
          <figure key={p.id} className={`objeto objeto--${p.id} entra`}>
            <Foto f={p.foto} sizes={ANCHOS[p.id]} />
            <figcaption>{p.nombre}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default function Productos({ variante, principal }) {
  return variante === 'grande' ? <Grande principal={principal} /> : <Franja principal={principal} />;
}
