import { useEffect, useLayoutEffect, useRef } from 'react';
import { paginas, perdida } from './paginas.js';
import { secciones } from './sections/registro.js';
import Nav from './sections/Nav.jsx';
import Footer from './sections/Footer.jsx';
import BarraCelular from './sections/BarraCelular.jsx';
import Perdida from './sections/Perdida.jsx';
import Panel from './editor/Panel.jsx';
import Visor from './sections/Visor.jsx';
import { usarConfig } from './editor/usarConfig.js';
import { usarPagina } from './rutas.js';
import { usarRevelar } from './revelar.js';

// false para la versión que se publica: el cliente ve la página sin el panel.
const MOSTRAR_PANEL = true;

// inicial: la página por la que se entró (ver main.jsx y servidor.jsx).
export default function App({ inicial = 'inicio' }) {
  const { pagina, vez, vuelve, y } = usarPagina(inicial);
  const [config, acciones] = usarConfig();
  const armado = config.paginas[pagina];
  const visibles = armado ? armado.orden.filter((id) => armado.activas.includes(id)) : [];
  const clave = [pagina, ...visibles.map((id) => id + (config.variantes[id] || ''))].join();
  const contenido = useRef(null);

  // Al pasar de página: arriba de todo (o a la parte que pide el link) y con el foco en el contenido nuevo.
  useLayoutEffect(() => {
    if (!vez) return;
    const parte = !vuelve && document.getElementById(location.hash.slice(1));
    if (parte) parte.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: y, behavior: 'instant' });
    contenido.current.focus({ preventScroll: true });
  }, [vez]);
  useEffect(() => { document.title = (paginas[pagina] || perdida).titulo; }, [pagina]);
  usarRevelar(clave, vez > 0 && !vuelve);
  // Con conexión lenta la página se ve antes de que cargue React. Si ya se tocó un botón, como el del menú, responde ahora.
  useEffect(() => {
    window.removeEventListener('click', window.recordarToque);
    window.tocado?.click();
    window.tocado = null;
  }, []);

  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <Nav pagina={pagina} />
      <main id="contenido" key={pagina} ref={contenido} tabIndex={-1}>
        {!armado && <Perdida />}
        {visibles.map((id, i) => {
          const S = secciones[id].componente;
          return <S key={id + (config.variantes[id] || '')} variante={config.variantes[id]} principal={pagina !== 'inicio' && i === 0} />;
        })}
      </main>
      <Footer pagina={pagina} />
      <BarraCelular clave={clave} />
      <Visor key={`visor-${pagina}`} />   {/* si estaba abierto, se cierra con la página */}
      {MOSTRAR_PANEL && armado && <Panel pagina={pagina} config={config} acciones={acciones} />}
    </>
  );
}
