import { useEffect } from 'react';
import { secciones } from './sections/registro.js';
import Nav from './sections/Nav.jsx';
import Footer from './sections/Footer.jsx';
import BarraCelular from './sections/BarraCelular.jsx';
import Panel from './editor/Panel.jsx';
import Visor from './sections/Visor.jsx';
import { usarConfig } from './editor/usarConfig.js';
import { usarRevelar } from './revelar.js';

// false para la versión que se publica: el cliente ve la página sin el panel.
const MOSTRAR_PANEL = true;

// dibujada: la página ya venía escrita en el HTML (ver main.jsx).
export default function App({ dibujada = false }) {
  const [config, acciones] = usarConfig();
  const visibles = config.orden.filter((id) => secciones[id].fija || config.activas[id]);
  const clave = visibles.map((id) => id + (config.variantes[id] || '')).join();
  usarRevelar(clave);
  // Con un link directo a una sección (…/#cultural), el navegador la busca antes de que React la dibuje: hay que llevarlo.
  // Al recargar no hace falta: el navegador vuelve solo adonde estaba.
  useEffect(() => {
    if (dibujada || performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [dibujada]);
  const links = visibles.filter((id) => secciones[id].menu).map((id) => ({ id, texto: secciones[id].menu }));

  return (
    <>
      <a className="saltar" href="#contenido">Ir al contenido</a>
      <Nav links={links} />
      <main id="contenido" tabIndex={-1}>
        {visibles.map((id) => {
          const S = secciones[id].componente;
          return <S key={id + (config.variantes[id] || '')} variante={config.variantes[id]} />;
        })}
      </main>
      <Footer links={links} />
      <BarraCelular clave={clave} />
      <Visor />
      {MOSTRAR_PANEL && <Panel config={config} acciones={acciones} />}
    </>
  );
}
