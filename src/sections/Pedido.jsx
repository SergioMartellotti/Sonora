import { catalogo, pedido } from '../content.js';
import { BotonWhatsapp, Encabezado, Foto, IconoBajar } from './ui.jsx';

// El final de la página de Cocinas: qué mandar para pedir un presupuesto y el catálogo para llevarse.
export default function Pedido({ principal }) {
  return (
    <section className="seccion fondo-arena" id="pedido" aria-labelledby="pedido-h">
      <div className="ancho pedido">
        <div>
          <Encabezado principal={principal} id="pedido-h" titulo={pedido.titulo} bajada={pedido.bajada} />
          <dl className="pedido__datos entra">
            {pedido.datos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <div className="pedido__accion entra"><BotonWhatsapp texto={pedido.accion} mensaje={pedido.mensaje} /></div>
        </div>
        <div className="pedido__catalogo entra">
          <div className="pedido__hojas">
            <Foto f={pedido.pagina} sizes="(min-width: 860px) 300px, 50vw" />
            <Foto f={pedido.tapa} sizes="(min-width: 860px) 340px, 58vw" />
          </div>
          <a className="boton boton--contorno" href={catalogo.archivo} download><IconoBajar />{catalogo.accion}</a>
          <p>{catalogo.detalle}</p>
        </div>
      </div>
    </section>
  );
}
