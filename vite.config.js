import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { paginaArmada } from './pagina-armada.js';

// base './': las rutas quedan relativas, así anda en GitHub Pages (usuario.github.io/Sonora/) y también con dominio propio.
export default defineConfig({ base: './', plugins: [react(), paginaArmada()] });
