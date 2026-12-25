import { hero, marca } from '../content.js';
import { href } from '../rutas.js';
import { BotonWhatsapp, Foto, unir } from './ui.jsx';
import { Copa } from './marca.jsx';

function Acciones() {
  return (
    <div className="portada__acciones">
      <BotonWhatsapp />
      <a className="enlace" href={href('trabajos')}>{hero.secundario}</a>
    </div>
  );
}

// Quién hace el trabajo: retrato, nombre y la aclaración del presupuesto.
function Firma() {
  return (
    <div className="portada__firma">
      <Foto f={hero.retrato} sizes="(min-width: 760px) 270px, 220px" carga="eager" />
      <p><strong>{marca.persona}</strong>{hero.nota}</p>
    </div>
  );
}

// "dividido" (la elegida): el texto a la izquierda y la foto a la derecha, con la copa del árbol asomando por detrás.
function Dividida() {
  return (
    <section className="portada portada--dividida" aria-labelledby="portada-h">
      <div className="ancho">
        <div className="portada__texto">
          <h1 id="portada-h">{unir(hero.titulo)}</h1>
          <p className="bajada">{hero.bajada}</p>
          <Acciones />
          <Firma />
        </div>
        <div className="portada__cuadro">
          <Copa className="copa--portada" />
          <Foto f={hero.foto} sizes="(min-width: 1200px) 500px, (min-width: 760px) 42vw, 100vw" prioridad />
        </div>
      </div>
    </section>
  );
}

// "cine": la foto llega hasta el borde de la pantalla y el texto va en una caja verde que se monta encima.
function Cine() {
  return (
    <section className="portada portada--cine" aria-labelledby="portada-h">
      <div className="portada__fondo"><Foto f={hero.foto} sizes="(min-width: 760px) 62vw, 100vw" prioridad /></div>
      <div className="ancho">
        <div className="portada__caja">
          <h1 id="portada-h">{unir(hero.titulo)}</h1>
          <p className="bajada">{hero.bajada}</p>
          <Acciones />
        </div>
      </div>
    </section>
  );
}

// "foto-arriba": tres trabajos de borde a borde y el texto debajo, en dos columnas.
function FotoArriba() {
  return (
    <section className="portada portada--arriba" aria-labelledby="portada-h">
      <div className="portada__friso">
        {hero.friso.map((f) => <Foto key={f.src} f={f} sizes="(min-width: 760px) 34vw, 80vw" prioridad />)}
      </div>
      <div className="ancho">
        <h1 id="portada-h">{unir(hero.titulo)}</h1>
        <div>
          <p className="bajada">{hero.bajada}</p>
          <Acciones />
        </div>
      </div>
    </section>
  );
}

export default function Hero({ variante }) {
  if (variante === 'cine') return <Cine />;
  if (variante === 'foto-arriba') return <FotoArriba />;
  return <Dividida />;
}
