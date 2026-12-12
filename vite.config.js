import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './': las rutas quedan relativas, así funciona también en GitHub Pages (usuario.github.io/repo/).
// optimizeDeps.entries: Vite solo revisa index.html (no las páginas de ejemplo del kit en public/assets).
export default defineConfig({ base: './', plugins: [react()], optimizeDeps: { entries: ['index.html'] } });
