import { useEffect, useState } from 'react';
import { BotonWhatsapp } from './ui.jsx';

// En el celular el botón de WhatsApp queda fijo abajo, salvo cuando ya se ve el de la portada o el del cierre.
export default function BarraCelular({ clave }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const aLaVista = new Set();
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? aLaVista.add(e.target) : aLaVista.delete(e.target)));
      setVisible(aLaVista.size === 0);
    });
    document.querySelectorAll('.portada__acciones .boton, .cierre__cta .boton').forEach((b) => obs.observe(b));
    return () => obs.disconnect();
  }, [clave]);
  return (
    <div className={`barra-celular ${visible ? 'is-visible' : ''}`}><BotonWhatsapp /></div>
  );
}
