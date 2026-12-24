import { useEffect, useRef } from 'react';
import { frase } from '../content.js';
import { unir } from './ui.jsx';
import { Copa } from './marca.jsx';

// Una frase grande: las palabras se encienden a medida que bajás.
export default function Frase() {
  const texto = useRef(null);

  useEffect(() => {
    const palabras = texto.current.querySelectorAll('span');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    texto.current.classList.add('frase__texto--apagada');
    // Cada palabra se enciende al cruzar el 60 % de la pantalla y se apaga si se vuelve a subir.
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => e.target.classList.toggle('is-encendida', e.isIntersecting || e.boundingClientRect.top < 0));
    }, { rootMargin: '0px 0px -40% 0px' });
    palabras.forEach((p) => obs.observe(p));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="seccion fondo-verde frase" id="taller" aria-label={frase.etiqueta}>
      <Copa className="copa--frase entra-copa" />
      <div className="ancho">
        <p className="frase__texto" ref={texto}>
          {unir(frase.texto).split(' ').map((p, i) => <span key={i}>{p} </span>)}
        </p>
      </div>
    </section>
  );
}
