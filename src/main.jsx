import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/libre-baskerville';
import '@fontsource-variable/montserrat';
import '@fontsource/bree-serif';
import App from './App.jsx';
import { leerEleccion } from './editor/usarConfig.js';
import { leerPagina } from './rutas.js';
import './app.css';

const raiz = document.getElementById('root');
const app = <StrictMode><App inicial={leerPagina(location.pathname)} /></StrictMode>;

// La versión publicada ya viene dibujada (pagina-armada.js) y React sigue desde ahí.
// Si en este navegador se eligió otra cosa en el panel, se dibuja de nuevo.
if (raiz.hasChildNodes() && !leerEleccion()) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
