import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Lo usa pagina-armada.js al compilar: devuelve el HTML de la página como se ve la primera vez.
export const dibujar = () => renderToString(<StrictMode><App /></StrictMode>);
