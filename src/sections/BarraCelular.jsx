import { useEffect, useState } from 'react';
import { BotonWhatsapp } from './ui.jsx';

// En el celular el botón de WhatsApp queda fijo abajo, salvo cuando ya se ve el de la portada o el del formulario.
export default function BarraCelular({ clave }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const botones = document.querySelectorAll('.portada__acciones .boton, .formulario .boton');
    if (!botones.length) { setVisible(true); return; }
    const aLaVista = new Set();
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? aLaVista.add(e.target) : aLaVista.delete(e.target)));
      setVisible(aLaVista.size === 0);
    });
    botones.forEach((b) => obs.observe(b));
    return () => obs.disconnect();
  }, [clave]);
  return (
    <aside className={`barra-celular ${visible ? 'is-visible' : ''}`} aria-label="Escribir por WhatsApp"><BotonWhatsapp /></aside>
  );
}
