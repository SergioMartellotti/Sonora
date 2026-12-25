import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { paginaArmada } from './pagina-armada.js';

// La versión publicada usa la carpeta /Sonora/ como base. Con dominio propio, cambiar a base: '/' y también SITIO, en src/paginas.js.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Sonora/' : '/',
  plugins: [react(), paginaArmada()],
}));
