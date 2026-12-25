import { href } from '../rutas.js';

// Lo que se ve en una dirección que no existe.
export default function Perdida() {
  return (
    <section className="seccion fondo-papel perdida" aria-labelledby="perdida-h">
      <div className="ancho">
        <h1 id="perdida-h">Esta página no existe</h1>
        <p className="bajada">Puede que el link esté mal escrito o que la página haya cambiado de lugar.</p>
        <a className="boton" href={href('inicio')}>Ir al inicio</a>
      </div>
    </section>
  );
}
