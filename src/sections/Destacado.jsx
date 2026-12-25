import { useState } from 'react';
import { destacado } from '../content.js';
import { href } from '../rutas.js';
import { usarDeslizar } from '../usarDeslizar.js';
import { Encabezado, Flechas, Foto, Marco, unir } from './ui.jsx';
import { abrirVisor } from './Visor.jsx';

// Trabajo destacado: las fotos con la línea fina corrida, y la ficha con una banda verde que se monta encima.
// Se pasa de un trabajo a otro con las flechas o, en el celular, deslizando las fotos.
export default function Destacado({ principal }) {
  const [i, setI] = useState(0);
  const total = destacado.items.length;
  const p = destacado.items[i];
  const ir = (paso) => setI((n) => (n + paso + total) % total);
  const deslizar = usarDeslizar(ir);
  const ver = (inicio) => abrirVisor({
    titulo: p.proyecto, texto: p.descripcion, fotos: p.fotos, inicio,
    mensaje: `Hola Sonora, vi en la web "${p.proyecto}" y quiero consultar por algo parecido`,
  });

  return (
    <section className="seccion fondo-papel" id="destacado" aria-labelledby="destacado-h">
      <div className="ancho">
        <Encabezado principal={principal} id="destacado-h" titulo={destacado.titulo} className="encabezado--fila">
          {!principal && <a className="enlace" href={href('trabajos')}>{destacado.todos}</a>}
        </Encabezado>
        <div className="destacado">
          <Marco lado="izquierda" className="destacado__marco">
            <div className="entra-foto">
              <div className="destacado__fotos" key={i} {...deslizar}>
                {p.fotos.map((f, k) => (
                  <button type="button" key={f.src} onClick={() => ver(k)} aria-label={`Ver completa: ${f.alt}`}>
                    <Foto f={f} sizes="(min-width: 960px) 340px, 50vw" />
                  </button>
                ))}
              </div>
            </div>
          </Marco>
          <div className="destacado__ficha">
            <div className="destacado__texto" aria-live="polite">
              <h3 className="destacado__banda">{unir(p.proyecto)}</h3>
              <div className="destacado__cuerpo" key={i}>
                <p>{p.descripcion}</p>
                <dl className="datos">
                  {p.datos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              </div>
            </div>
            <Flechas i={i} total={total} ir={ir} que="Trabajo" className="destacado__flechas" />
          </div>
        </div>
      </div>
    </section>
  );
}
