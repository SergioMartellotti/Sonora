import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/libre-baskerville';
import '@fontsource-variable/montserrat';
import '@fontsource/bree-serif';
import App from './App.jsx';
import { leerEleccion } from './editor/usarConfig.js';
import './app.css';

const raiz = document.getElementById('root');

// La versión publicada ya viene dibujada (pagina-armada.js) y React sigue desde ahí.
// Si en este navegador se eligió otra cosa en el panel, se dibuja de nuevo.
const dibujada = raiz.hasChildNodes() && !leerEleccion();
const app = <StrictMode><App dibujada={dibujada} /></StrictMode>;
if (dibujada) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
