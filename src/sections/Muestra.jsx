// Una placa de muestra: el tono va por color y la textura (veta, hilado, cemento) por encima.
// tipo: madera, hilado, cemento, varillado, moldura o liso.
export default function Muestra({ nombre, tono, tipo = 'liso', children }) {
  return (
    <figure className="muestra">
      <span className={`muestra__placa muestra__placa--${tipo}`} style={{ '--tono': tono }} />
      <figcaption>{nombre}{children}</figcaption>
    </figure>
  );
}
