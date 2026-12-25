import { useEffect, useRef, useState } from 'react';
import { plano } from '../content.js';
import { Encabezado, Foto } from './ui.jsx';
import PlanoCocina from './PlanoCocina.jsx';

// El plano y la cocina terminada, uno encima del otro. La línea se arrastra desde cualquier lugar de la foto, se lleva
// con un toque o se mueve con las flechas del teclado.
function Comparador() {
  const [p, setP] = useState(100);             // cuánto se ve del plano, en %
  const [suave, setSuave] = useState(false);
  const caja = useRef(null);
  const toque = useRef(null);
  const usado = useRef(false);

  const mover = (valor, conCurva = false) => {
    usado.current = true;
    setSuave(conCurva && !matchMedia('(prefers-reduced-motion: reduce)').matches);
    setP(Math.max(0, Math.min(100, valor)));
  };

  // La primera vez que se ve, la línea va sola hasta el medio: así se entiende que se mueve.
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      if (!usado.current) mover(54, true);
    }, { threshold: 0.5 });
    obs.observe(caja.current);
    return () => obs.disconnect();
  }, []);

  const lugar = (e) => {
    const c = caja.current.getBoundingClientRect();
    return ((e.clientX - c.left) / c.width) * 100;
  };
  const alApoyar = (e) => {
    if (e.button) return;
    toque.current = { x: e.clientX, y: e.clientY, arrastra: false };
  };
  const alMover = (e) => {
    const t = toque.current;
    if (!t) return;
    const dx = Math.abs(e.clientX - t.x);
    // Más horizontal que vertical: si no, la persona está bajando por la página.
    if (!t.arrastra && dx > 4 && dx > Math.abs(e.clientY - t.y)) {
      t.arrastra = true;
      caja.current.setPointerCapture(e.pointerId);
    }
    if (t.arrastra) mover(lugar(e));
  };
  const alSoltar = (e) => {
    const t = toque.current;
    toque.current = null;
    if (t && !t.arrastra && e.type === 'pointerup' && Math.abs(e.clientY - t.y) < 8) mover(lugar(e), true);
  };

  return (
    <div className={`comparador ${suave ? 'comparador--suave' : ''}`} ref={caja} style={{ '--p': `${p}%` }}
      onPointerDown={alApoyar} onPointerMove={alMover} onPointerUp={alSoltar} onPointerCancel={alSoltar} onDragStart={(e) => e.preventDefault()}>
      <Foto f={plano.foto} sizes="(min-width: 860px) 560px, 92vw" />
      <span className="comparador__rotulo comparador__rotulo--foto">La cocina</span>
      <div className="comparador__plano">
        <PlanoCocina />
        <span className="comparador__rotulo">El plano</span>
      </div>
      <input type="range" min="0" max="100" value={Math.round(p)} onChange={(e) => mover(+e.target.value)}
        aria-label="Comparar el plano con la cocina terminada" aria-valuetext={`Se ve el ${Math.round(p)} % del plano`} />
      <span className="comparador__linea" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M9 6.5 3.5 12 9 17.5M15 6.5l5.5 5.5-5.5 5.5" /></svg>
      </span>
    </div>
  );
}

export default function Plano({ principal }) {
  return (
    <section className="seccion fondo-verde plano" id="plano" aria-labelledby="plano-h">
      <div className="ancho plano__fila">
        <div className="plano__texto">
          <Encabezado principal={principal} id="plano-h" titulo={plano.titulo} bajada={plano.bajada} />
          <ul className="plano__partes entra" role="list">
            {plano.partes.map(([letra, texto]) => <li key={letra} data-parte={letra}><span>{letra}</span>{texto}</li>)}
          </ul>
          <p className="plano__nota entra">{plano.nota}</p>
        </div>
        <Comparador />
      </div>
    </section>
  );
}
