import { cultural } from '../content.js';
import { Flecha, Foto as FotoBase } from './ui.jsx';

// Componente "Sonora Cultural": la noche mensual en el taller.
// Variantes: "noche" (fondo oscuro con fotos) y "afiche" (colores y letras de los afiches).

function Encabezado() {
  return (
    <div className="cultural__head stack-4">
      <img className="cultural__logo" src={cultural.logo} alt="" width="134" height="106" />
      <p className="cultural__marca"><span className="cultural__firma">Sonora</span> Carpintería Cultural</p>
      <h2 id="cultural-h">{cultural.titulo}</h2>
      <p className="cultural__texto">{cultural.texto}</p>
      <ul className="cultural__ejes">
        {cultural.ejes.map((e) => <li key={e}>{e}</li>)}
        <li>{cultural.lugar}</li>
      </ul>
    </div>
  );
}

function Fechas() {
  const p = cultural.proxima;
  return (
    <div className="cultural__fechas">
      {p ? (
        <>
          <h3>Próxima fecha</h3>
          <div className="cultural__fecha cultural__fecha--proxima">
            <span className="cultural__dia">{p.fecha}</span>
            <div><strong>{p.artista}</strong><span>{p.detalle} · {p.hora} · Entrada {p.entrada}</span></div>
          </div>
        </>
      ) : (
        <>
          <h3>Últimas noches</h3>
          {cultural.ultimas.map((f) => (
            <div className="cultural__fecha" key={f.fecha}>
              <span className="cultural__dia">{f.fecha}</span>
              <div><strong>{f.artista}</strong><span>{f.detalle}</span></div>
            </div>
          ))}
        </>
      )}
      <a className="btn btn--primary cultural__btn" href={cultural.instagram} target="_blank" rel="noopener">
        {cultural.accion}<Flecha />
      </a>
    </div>
  );
}

function Foto({ f, className = '' }) {
  return (
    <figure className={`cultural__foto m-zoom ${className}`}>
      <FotoBase f={f} />
      {f.credito && <small className="cultural__credito">{f.credito}</small>}
    </figure>
  );
}

export default function Cultural({ variante }) {
  const [grande, ...chicas] = cultural.fotos;

  if (variante === 'afiche') {
    return (
      <section className="section cultural cultural--afiche" id="cultural" aria-labelledby="cultural-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-6 stack-6">
              <Encabezado />
              <Fechas />
            </div>
            <div className="span-5 start-8 cultural__marco">
              <Foto f={chicas[0]} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section cultural cultural--noche" id="cultural" aria-labelledby="cultural-h" style={{ '--hm': 2 }}>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-6">
            <Encabezado />
            <Fechas />
          </div>
          <div className="span-6 start-7 cultural__collage">
            <Foto f={grande} className="cultural__foto--ancha" />
            {chicas.map((f) => <Foto key={f.src} f={f} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
