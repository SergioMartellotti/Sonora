import { useEffect, useRef } from 'react';
import { frase } from '../content.js';

// Una frase grande: las palabras pasan de gris a tinta a medida que bajás.
export default function Frase() {
  const ref = useRef(null);
  const partes = frase.texto.split(/(\*\*[^*]+\*\*)/).filter(Boolean);
  const palabras = partes.flatMap((p) => {
    const fuerte = p.startsWith('**');
    return p.replace(/\*\*/g, '').split(/(\s+)/).map((w) => ({ w, fuerte }));
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) { el?.classList.add('frase--quieta'); return; }
    // Cada palabra se marca cuando cruza el 55% de la pantalla (y se apaga si volvés a subir).
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) e.target.classList.toggle('is-on', e.isIntersecting || e.boundingClientRect.top < 0);
    }, { rootMargin: '0px 0px -45% 0px' });
    el.querySelectorAll('.frase__w').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section frase" id="taller" aria-label={frase.etiqueta}>
      <img className="hojas-deco hojas-deco--der" src={frase.hojas} alt="" aria-hidden="true" />
      <img className="hojas-deco hojas-deco--izq" src={frase.hojas} alt="" aria-hidden="true" />
      <div className="wrap">
        <img className="frase__arbol" src={frase.arbol} alt="" width="64" height="51" />
        <p className="t-label">{frase.etiqueta}</p>
        <p className="frase__texto" ref={ref}>
          {palabras.map((p, i) => /^\s+$/.test(p.w)
            ? p.w
            : <span key={i} className={`frase__w ${p.fuerte ? 'frase__w--fuerte' : ''}`}>{p.w}</span>)}
        </p>
      </div>
    </section>
  );
}
