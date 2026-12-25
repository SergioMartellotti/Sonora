import { useState } from 'react';
import { servicios, linkWhatsapp } from '../content.js';
import { Encabezado, Foto, Marco } from './ui.jsx';
import { Icono } from './iconos.jsx';
import { abrirVisor } from './Visor.jsx';

// Un servicio con fotos abre el visor. Uno sin fotos es un link a WhatsApp con la consulta escrita.
function Fila({ s, className, children, ...resto }) {
  if (!s.galeria) {
    return <a className={className} href={linkWhatsapp(s.mensaje)} target="_blank" rel="noopener" {...resto}>{children}</a>;
  }
  const ver = () => abrirVisor({
    titulo: s.nombre, texto: s.linea, fotos: s.galeria, mensaje: `Hola Sonora, quiero consultar por ${s.nombre.toLowerCase()}`,
  });
  return <button type="button" className={className} onClick={ver} {...resto}>{children}</button>;
}

const accion = (s) => (s.galeria ? (s.galeria.length > 1 ? `Ver ${s.galeria.length} fotos` : 'Ver la foto') : 'Consultar');

// "lista-foto" (la elegida): al pasar por cada servicio cambia la foto de al lado.
function ListaConFoto({ principal }) {
  const [activo, setActivo] = useState(0);
  const mostrar = (i) => { if (servicios.items[i].foto) setActivo(i); };
  return (
    <div className="servicios">
      <div>
        <Encabezado principal={principal} id="servicios-h" titulo={servicios.titulo} bajada={servicios.bajada} />
        <ul className="servicios__lista" role="list">
          {servicios.items.map((s, i) => (
            <li key={s.nombre} className="entra">
              <Fila s={s} className={`servicio ${s.foto ? 'servicio--con-foto' : ''}`} onPointerEnter={() => mostrar(i)} onFocus={() => mostrar(i)}>
                <Icono nombre={s.icono} />
                <span className="servicio__texto">
                  <span className="servicio__nombre">{s.nombre}</span>
                  <span>{s.linea}</span>
                </span>
                <span className="servicio__accion">{accion(s)}</span>
                {s.foto && <span className="servicio__mini"><Foto f={s.foto} sizes="72px" /></span>}
              </Fila>
            </li>
          ))}
        </ul>
      </div>
      <Marco className="servicios__marco">
        <div className="servicios__foto entra-foto" aria-hidden="true">
          <div>
            {servicios.items.map((s, i) => s.foto && (
              <Foto key={s.nombre} f={s.foto} sizes="460px" className={i === activo ? 'is-activa' : ''} />
            ))}
          </div>
        </div>
      </Marco>
    </div>
  );
}

// "tarjetas": sin foto al lado; cada servicio en su tarjeta.
function Tarjetas({ principal }) {
  return (
    <>
      <Encabezado principal={principal} id="servicios-h" titulo={servicios.titulo} bajada={servicios.bajada} />
      <ul className="tarjetas" role="list">
        {servicios.items.map((s) => (
          <li key={s.nombre} className="entra">
            <Fila s={s} className="tarjeta">
              <Icono nombre={s.icono} />
              <span className="servicio__nombre">{s.nombre}</span>
              <span>{s.linea}</span>
              <span className="servicio__accion">{accion(s)}</span>
            </Fila>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Servicios({ variante, principal }) {
  return (
    <section className="seccion fondo-papel" id="servicios" aria-labelledby="servicios-h">
      <div className="ancho">{variante === 'tarjetas' ? <Tarjetas principal={principal} /> : <ListaConFoto principal={principal} />}</div>
    </section>
  );
}
