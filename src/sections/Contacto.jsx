import { useRef, useState } from 'react';
import { contacto, hero, marca, linkWhatsapp } from '../content.js';
import { Encabezado, Foto, IconoWhatsapp } from './ui.jsx';
import Datos from './Datos.jsx';

// Un formulario corto que arma el mensaje y abre WhatsApp. No guarda ni manda datos a ningún otro lado.
// Al lado, quién responde y las otras formas de contacto.
export default function Contacto({ principal }) {
  const [datos, setDatos] = useState({ nombre: '', tipo: contacto.tipos[0], medidas: '', zona: '' });
  const [error, setError] = useState('');
  const nombre = useRef(null);
  const set = (k) => (e) => {
    setDatos({ ...datos, [k]: e.target.value });
    if (k === 'nombre') setError('');
  };

  function enviar(e) {
    e.preventDefault();
    if (!datos.nombre.trim()) {
      setError('Escribí tu nombre para que sepamos a quién responder.');
      nombre.current.focus();
      return;
    }
    const texto = `Hola, soy ${datos.nombre.trim().replace(/\.+$/, '')}. Quiero un presupuesto para: ${datos.tipo}.`
      + (datos.medidas.trim() ? ` Medidas aproximadas: ${datos.medidas.trim()}.` : '')
      + (datos.zona.trim() ? ` Zona: ${datos.zona.trim()}.` : '');
    window.open(linkWhatsapp(texto), '_blank', 'noopener');
  }

  return (
    <section className="seccion fondo-papel" id="contacto-form" aria-labelledby="contacto-h">
      <div className="ancho contacto">
        <Encabezado principal={principal} id="contacto-h" titulo={contacto.titulo} bajada={contacto.bajada} />
        <form className="formulario entra" onSubmit={enviar} noValidate>
          <div className="campo">
            <label htmlFor="c-nombre">Nombre</label>
            <input id="c-nombre" ref={nombre} value={datos.nombre} onChange={set('nombre')} autoComplete="name"
              aria-invalid={!!error} aria-describedby={error ? 'c-nombre-error' : undefined} />
            {error && <p className="campo__error" id="c-nombre-error">{error}</p>}
          </div>
          <div className="campo">
            <label htmlFor="c-tipo">Qué querés hacer</label>
            <select id="c-tipo" value={datos.tipo} onChange={set('tipo')}>{contacto.tipos.map((t) => <option key={t}>{t}</option>)}</select>
          </div>
          <div className="campo">
            <label htmlFor="c-medidas">Medidas aproximadas <span>(opcional)</span></label>
            <input id="c-medidas" value={datos.medidas} onChange={set('medidas')} placeholder="2,40 m de ancho por 2,60 m de alto" />
          </div>
          <div className="campo">
            <label htmlFor="c-zona">Barrio o localidad <span>(opcional)</span></label>
            <input id="c-zona" value={datos.zona} onChange={set('zona')} autoComplete="address-level2" />
          </div>
          <button className="boton" type="submit"><IconoWhatsapp />{marca.accion}</button>
        </form>
        <div className="contacto__otros entra">
          <Foto f={hero.retrato} sizes="300px" />
          <div>
            <p className="contacto__nombre">{marca.persona}</p>
            <p>{contacto.otros}</p>
          </div>
          <Datos />
        </div>
      </div>
    </section>
  );
}
