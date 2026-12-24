import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Al compilar, dibuja la página una vez y la deja escrita en index.html. Así se ve antes de que cargue el JavaScript
// y los buscadores leen los textos. En el navegador, React sigue desde ese mismo HTML (ver src/main.jsx).
export function paginaArmada() {
  let conf;
  return {
    name: 'pagina-armada',
    apply: 'build',
    configResolved(c) { conf = c; },

    // Las dos letras de la portada se piden enseguida, junto con los estilos.
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        return Object.keys(bundle)
          .filter((f) => /(libre-baskerville|montserrat)-latin-wght-normal.*\.woff2$/.test(f))
          .map((f) => ({ tag: 'link', injectTo: 'head-prepend', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: conf.base + f, crossorigin: '' } }));
      },
    },

    async closeBundle() {
      const salida = resolve(conf.root, 'node_modules/.pagina-armada');
      await build({
        root: conf.root, base: conf.base, configFile: false, logLevel: 'warn', plugins: [react()],
        define: { 'import.meta.env.BASE_URL': JSON.stringify(conf.base) },   // las fotos, con la misma ruta que en el navegador
        build: { ssr: 'src/servidor.jsx', outDir: salida, emptyOutDir: true, copyPublicDir: false },
      });
      const { dibujar } = await import(pathToFileURL(resolve(salida, 'servidor.js')).href);
      const dist = resolve(conf.root, conf.build.outDir);
      const archivo = resolve(dist, 'index.html');
      // Los estilos van dentro de la página: es una sola, y así el celular se ahorra un viaje antes de mostrar algo.
      const html = readFileSync(archivo, 'utf8').replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => {
        const hoja = resolve(dist, href);
        const css = readFileSync(hoja, 'utf8').replace(/url\((\.\.?)\//g, (_, desde) => (desde === '.' ? 'url(./assets/' : 'url(./'));
        rmSync(hoja);
        return `<style>${css.trim()}</style>`;
      });
      const vacio = '<div id="root"></div>';
      if (!html.includes(vacio)) throw new Error('pagina-armada: no encontré <div id="root"></div> en index.html');
      // React pone adelante los pedidos anticipados de las fotos de la portada: van en el <head>.
      const [, precargas, pagina] = dibujar().match(/^((?:<link[^>]*>)*)([^]*)$/);
      writeFileSync(archivo, html.replace('</head>', () => `${precargas}\n</head>`).replace(vacio, () => `<div id="root">${pagina}</div>`));
    },
  };
}
