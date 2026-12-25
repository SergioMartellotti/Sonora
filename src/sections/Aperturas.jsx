import { aperturas, lineas } from '../content.js';
import { href } from '../rutas.js';
import { Encabezado } from './ui.jsx';

// Cada dibujo es el mismo mueble: a la izquierda cortado de costado, a la derecha de frente, con las alturas alineadas.
// Lo que se agarra (tirador, gola, hueco) va lleno; el resto, en línea.
const CENTROS = [187, 265];                       // las dos columnas de cajones, de frente
const Flecha = ({ d, punta }) => <path className="ap__flecha" d={`${d}${punta}`} />;

// arriba y abajo: dónde empieza y termina cada frente. costado: el contorno de los frentes si no son lisos.
function Mueble({ arriba = [40, 116], abajo = [120, 204], costado, veta = false, children }) {
  return (
    <svg className="ap" viewBox="0 0 320 226" aria-hidden="true">
      <path className="ap__fino" d="M4 222H116M134 222H318M56 206V222M156 206V222M296 206V222M112 36V206M44 206H112M44 36V206" />
      <path className="ap__cuerpo" d="M14 22H112V36H14ZM142 22H310V36H142Z" />
      <path className="ap__cuerpo" d={costado || [arriba, abajo].map(([a, b]) => `M30 ${a}H42V${b}H30Z`).join('')} />
      {[arriba, abajo].map(([a, b]) => <path key={a} className="ap__cuerpo" d={`M148 ${a}H225V${b}H148ZM229 ${a}H304V${b}H229Z`} />)}
      {veta && <path className="ap__fino" d="M160 74V112M171 72V113M183 74V112M196 72V113M208 74V112M241 72V113M253 74V112M266 72V113M279 74V112M291 72V113M160 154V200M171 152V201M183 154V200M196 152V201M208 154V200M241 152V201M253 154V200M266 152V201M279 154V200M291 152V201" />}
      {children}
    </svg>
  );
}

const DIBUJOS = {
  tirador: (
    <Mueble>
      {[62, 142].map((y) => (
        <g key={y}>
          <path className="ap__cuerpo" d={`M30 ${y}H19`} />
          <circle className="ap__clave" cx="16" cy={y} r="4" />
          {CENTROS.map((x) => <rect key={x} className="ap__clave" x={x - 24} y={y - 3} width="48" height="6" rx="3" />)}
        </g>
      ))}
    </Mueble>
  ),
  toque: (
    <Mueble costado="M20 40H32V116H20ZM30 120H42V204H30Z">
      <path className="ap__guiones" d="M36 40H42V116H36" />
      <path className="ap__fino" d="M32 58H98V104H32" />
      <Flecha d="M0 78H14" punta="M9 73L14 78L9 83" />
      <circle className="ap__clave" cx="187" cy="78" r="5" />
      <circle className="ap__onda" cx="187" cy="78" r="12" />
      <circle className="ap__onda" cx="187" cy="78" r="19" opacity=".55" />
    </Mueble>
  ),
  aluminio: (
    <Mueble arriba={[58, 112]} abajo={[132, 204]}>
      <path className="ap__perfil" d="M64 38V62Q64 66 60 66H47V60M47 104V108Q47 110 49 110H60Q64 110 64 114V130Q64 134 60 134H49Q47 134 47 136V141" />
      <Flecha d="M2 47H42Q53 47 53 55" punta="M48 51L53 56L58 51" />
      <path className="ap__clave" d="M148 39H304V54H148ZM148 115H304V129H148Z" />
    </Mueble>
  ),
  madera: (
    <Mueble veta costado="M30 40H42V116H30V67L38 61V52H30ZM30 120H42V204H30V147L38 141V132H30Z">
      <Flecha d="M2 57H27" punta="M22 52L27 57L22 62" />
      {[59, 139].map((y) => CENTROS.map((x) => <rect key={x + y} className="ap__clave" x={x - 26} y={y - 7} width="52" height="14" rx="7" />))}
    </Mueble>
  ),
};

// Las cuatro formas de abrir que nombra el catálogo, con las líneas que usan cada una.
export default function Aperturas({ principal }) {
  return (
    <section className="seccion fondo-verde aperturas" id="aperturas" aria-labelledby="aperturas-h">
      <div className="ancho">
        <Encabezado principal={principal} id="aperturas-h" titulo={aperturas.titulo} bajada={aperturas.bajada} />
        <ul className="aperturas__lista" role="list">
          {aperturas.items.map((a) => (
            <li key={a.id} className="apertura entra">
              {DIBUJOS[a.id]}
              <h3>{a.nombre}</h3>
              <p>{a.texto}</p>
              <ul role="list" aria-label={`Líneas que se abren así: ${a.nombre}`}>
                {a.lineas.map((id) => <li key={id}><a href={href('cocinas', id)}>{lineas.items.find((l) => l.id === id).corto}</a></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
