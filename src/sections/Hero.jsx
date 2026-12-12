import { hero } from '../content.js';
import { BotonWhatsapp, Foto as FotoBase } from './ui.jsx';

function Foto({ className = '' }) {
  return (
    <FotoBase f={hero.foto} className={className} eager ancho={hero.foto.ancho} alto={hero.foto.alto} />
  );
}

function Botones() {
  return (
    <div className="btn-row">
      <BotonWhatsapp />
      <a className="btn btn--secondary" href="#trabajos">{hero.secundario}</a>
    </div>
  );
}

// Variante "cine": la foto ocupa toda la pantalla y el texto va en una caja oscura.
function HeroCine() {
  return (
    <section className="hero hero--film" data-enter aria-labelledby="hero-h">
      <div className="wrap"><div className="hero-text hero__in">
        <div className="hero__media hero__fill">
          <Foto />
          <div className="hero__over">
            <div>
              <h1 key={hero.titulo} id="hero-h">{hero.titulo}</h1>
              <p className="hero__lead">{hero.bajada}</p>
              <Botones />
            </div>
          </div>
        </div>
      </div></div>
    </section>
  );
}

// Variante "dividido": texto a la izquierda, foto a la derecha.
function HeroDividido() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <img className="hojas-deco hojas-deco--hero" src={hero.hojas} alt="" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-text grid hero-split">
          <div className="hero-copy span-6">
            <p className="hero__ante">{hero.antetitulo}</p>
            <h1 key={hero.titulo} id="hero-h">{hero.titulo}</h1>
            <p className="t-lead">{hero.bajada}</p>
            <Botones />
          </div>
          <div className="hero-visual frame frame--photo span-6 start-7">
            <Foto className="frame__img" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Variante "foto arriba": la foto de borde a borde y el texto debajo, sin caja.
function HeroFotoArriba() {
  return (
    <section className="hero hero-photo-top" data-enter aria-labelledby="hero-h">
      <div className="hero-photo-top__img"><Foto /></div>
      <div className="wrap">
        <div className="grid hero-photo-top__text">
          <h1 key={hero.titulo} id="hero-h" className="span-6">{hero.titulo}</h1>
          <div className="span-6 start-7 stack-4">
            <p className="t-lead">{hero.bajada}</p>
            <Botones />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Hero({ variante }) {
  if (variante === 'dividido') return <HeroDividido />;
  if (variante === 'foto-arriba') return <HeroFotoArriba />;
  return <HeroCine />;
}
