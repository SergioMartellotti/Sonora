import { cultural, marca } from '../content.js';

// Los datos de contacto. Están en el pie de todas las páginas y en la de Contacto.
export default function Datos({ className = '' }) {
  return (
    <dl className={`contactos ${className}`}>
      <div><dt>Teléfono</dt><dd><a href={`tel:+${marca.whatsapp}`}>{marca.telefono}</a></dd></div>
      <div>
        <dt>Instagram</dt>
        <dd><a href={marca.instagram} target="_blank" rel="noopener">@sonora.diseno</a></dd>
        <dd><a href={cultural.instagram} target="_blank" rel="noopener">@culturalsonora</a></dd>
      </div>
      <div className="contactos__largo"><dt>Mail</dt><dd><a href={`mailto:${marca.email}`}>{marca.email}</a></dd></div>
      <div className="contactos__largo"><dt>Taller</dt><dd><span>{marca.zona}</span></dd></div>
    </dl>
  );
}
