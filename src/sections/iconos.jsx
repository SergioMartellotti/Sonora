// Íconos de línea fina para los servicios. Se dibujan con el color del texto (currentColor).
// Para sumar uno: agregá una entrada acá y poné su nombre en "icono" del servicio en content.js.
const trazos = {
  cocina: (
    <>
      <rect x="6" y="6" width="36" height="11" rx="1" />
      <path d="M24 6v11M20 13h-2M30 13h-2" />
      <path d="M4 26h40" />
      <rect x="6" y="26" width="36" height="16" rx="1" />
      <path d="M18 26v16M30 26v16M10 31h4M22 31h4M34 31h4" />
      <path d="M33 22.5h6M9 22.5h10" />
    </>
  ),
  placar: (
    <>
      <rect x="10" y="4" width="28" height="38" rx="1" />
      <path d="M24 4v38M21.5 21v5M26.5 21v5M10 10h28" />
      <path d="M13 42v2M35 42v2" />
    </>
  ),
  vanitorio: (
    <>
      <path d="M8 24h32" />
      <path d="M15 24c0 3.5 4 5.5 9 5.5s9-2 9-5.5" />
      <path d="M24 24v-9h4v2" />
      <rect x="10" y="29.5" width="28" height="13" rx="1" />
      <path d="M24 29.5v13M21 34h-2M29 34h-2" />
      <rect x="14" y="4" width="20" height="8" rx="1" />
    </>
  ),
  escritorio: (
    <>
      <path d="M4 22h40" />
      <path d="M8 22v20" />
      <rect x="28" y="22" width="13" height="20" rx="1" />
      <path d="M28 29h13M28 36h13M33 25.5h3M33 32.5h3M33 39h3" />
      <rect x="11" y="8" width="15" height="10" rx="1" />
      <path d="M18.5 18v4" />
    </>
  ),
  diseno: (
    <>
      <path d="M7 41V13l28 28z" />
      <path d="M12 36V25l11 11z" />
      <path d="M7 19h3M7 25h2M7 31h3" />
      <path d="M31 7l10 10-14 14-5 1 1-5z" />
      <path d="M28 10l10 10" />
    </>
  ),
};

export function Icono({ nombre, className = '' }) {
  const t = trazos[nombre];
  if (!t) return null;
  return (
    <svg className={`icono ${className}`} viewBox="0 0 48 48" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {t}
    </svg>
  );
}
