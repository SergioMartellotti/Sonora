import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/lora';
import '@fontsource-variable/montserrat';
import latinWoff2 from '@fontsource-variable/lora/files/lora-latin-wght-normal.woff2?url';
import App from './App.jsx';
import './app.css';

// La letra del título se pide enseguida, antes de que la portada arme su animación.
const pre = document.createElement('link');
Object.assign(pre, { rel: 'preload', as: 'font', type: 'font/woff2', href: latinWoff2, crossOrigin: 'anonymous' });
document.head.appendChild(pre);

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
