import { useEffect } from 'react';
import { secciones } from './sections/registro.js';
import Nav from './sections/Nav.jsx';
import Footer from './sections/Footer.jsx';
import { BotonWhatsapp } from './sections/ui.jsx';
import Panel from './editor/Panel.jsx';
import Visor from './sections/Visor.jsx';
import { usarConfig } from './editor/usarConfig.js';
import { usarRevelar } from './revelar.js';

// false para la versión que se publica: el cliente ve la página sin el panel.
const MOSTRAR_PANEL = true;

export default function App() {
  const [config, acciones] = usarConfig();
  const visibles = config.orden.filter((id) => secciones[id].fija || config.activas[id]);
  usarRevelar(visibles.map((id) => id + (config.variantes[id] || '')).join());
  const links = visibles.filter((id) => secciones[id].menu).map((id) => ({ id, texto: secciones[id].menu }));

  // Las animaciones del kit (entrada de la portada, efectos del menú) se cargan una vez.
  useEffect(() => {
    if (document.querySelector('script[data-kit-motion]')) return;
    const s = document.createElement('script');
    s.type = 'module'; s.src = import.meta.env.BASE_URL + 'assets/motion/motion.js'; s.dataset.kitMotion = '';
    document.body.appendChild(s);
  }, []);

  return (
    <>
      <Nav links={links} />
      <main id="top">
        {visibles.map((id) => {
          const S = secciones[id].componente;
          return <S key={id + (config.variantes[id] || '')} variante={config.variantes[id]} />;
        })}
      </main>
      <Footer links={links} />
      <nav className="actionbar" aria-label="Acciones rápidas" data-bar="always">
        <BotonWhatsapp flecha={false} />
      </nav>
      <Visor />
      {MOSTRAR_PANEL && <Panel config={config} acciones={acciones} />}
    </>
  );
}
