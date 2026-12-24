import { productos, linkWhatsapp } from '../content.js';
import { Encabezado, Foto } from './ui.jsx';

const ANCHOS = { buzos: '(min-width: 960px) 680px, 95vw', kit: '(min-width: 960px) 620px, 95vw', regla: '(min-width: 960px) 520px, 95vw' };

// Objetos con la marca, recortados y apoyados directo sobre el fondo arena.
export default function Productos() {
  return (
    <section className="seccion fondo-arena" id="productos" aria-labelledby="productos-h">
      <div className="ancho objetos">
        <div className="objetos__texto">
          <Encabezado id="productos-h" titulo={productos.titulo} bajada={productos.bajada} />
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
