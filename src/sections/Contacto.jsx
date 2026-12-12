import { useState } from 'react';
import { contacto, marca, linkWhatsapp } from '../content.js';

// Componente nuevo: un formulario corto que arma el mensaje y abre WhatsApp.
export default function Contacto() {
  const [datos, setDatos] = useState({ nombre: '', tipo: contacto.tipos[0], medidas: '', zona: '' });
  const [error, setError] = useState('');
  const set = (k) => (e) => setDatos({ ...datos, [k]: e.target.value });

  function enviar(e) {
    e.preventDefault();
    if (!datos.nombre.trim()) { setError('Escribí tu nombre para que sepamos a quién responder.'); return; }
    setError('');
    const texto = `Hola, soy ${datos.nombre}. Quiero un presupuesto para: ${datos.tipo}.`
      + (datos.medidas ? ` Medidas aproximadas: ${datos.medidas}.` : '')
      + (datos.zona ? ` Zona: ${datos.zona}.` : '');
    window.open(linkWhatsapp(texto), '_blank', 'noopener');
  }

  return (
    <section className="section" id="contacto-form" aria-labelledby="contacto-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 section-head"><h2 id="contacto-h">{contacto.titulo}</h2><p>{contacto.bajada}</p></div>
          <form className="form span-6 start-7 contacto-form" onSubmit={enviar} noValidate>
            <div className="field"><label htmlFor="c-nombre">Nombre</label>
              <input id="c-nombre" value={datos.nombre} onChange={set('nombre')} autoComplete="name" aria-invalid={!!error} aria-describedby="c-nombre-err" />
              {error && <p className="field__error" id="c-nombre-err">{error}</p>}</div>
            <div className="field"><label htmlFor="c-tipo">Qué querés hacer</label>
              <select id="c-tipo" value={datos.tipo} onChange={set('tipo')}>{contacto.tipos.map((t) => <option key={t}>{t}</option>)}</select></div>
            <div className="field"><label htmlFor="c-medidas">Medidas aproximadas</label>
              <input id="c-medidas" value={datos.medidas} onChange={set('medidas')} placeholder="Ej.: 2,40 m de ancho por 2,60 de alto" /></div>
            <div className="field"><label htmlFor="c-zona">Barrio o localidad</label>
              <input id="c-zona" value={datos.zona} onChange={set('zona')} autoComplete="address-level2" /></div>
            <div className="btn-row"><button className="btn btn--primary" type="submit">{marca.accion}</button></div>
          </form>
        </div>
      </div>
    </section>
  );
}
