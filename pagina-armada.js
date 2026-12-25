import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITIO, paginas, perdida } from './src/paginas.js';

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Pone en la página su título, su descripción y su dirección: es lo que leen los buscadores y la vista previa de WhatsApp.
function conDatos(html, { titulo, descripcion, ruta }) {
  const t = escapar(titulo), d = escapar(descripcion), url = SITIO + (ruta ?? '');
  const salida = html
    .replace(/<title>[^<]*/, () => `<title>${t}`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + d)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + t)
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + d)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url)
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url);
  return ruta === undefined ? salida.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">') : salida;
}

// Al compilar, dibuja cada página una vez y la deja escrita en su carpeta (dist/trabajos/index.html y las demás). Así se ve
// antes de que cargue el JavaScript, los buscadores leen los textos y se puede entrar directo a cualquiera.
// En el navegador, React sigue desde ese mismo HTML (ver src/main.jsx). También arma 404.html y el mapa para los buscadores.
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
        define: { 'import.meta.env.BASE_URL': JSON.stringify(conf.base) },   // las fotos y los links, con la misma ruta que en el navegador
        build: { ssr: 'src/servidor.jsx', outDir: salida, emptyOutDir: true, copyPublicDir: false },
      });
      const { dibujar } = await import(pathToFileURL(resolve(salida, 'servidor.js')).href);
      const dist = resolve(conf.root, conf.build.outDir);

      // Los estilos van dentro de cada página: así el celular se ahorra un viaje antes de mostrar algo.
      let hoja;
      const base = readFileSync(resolve(dist, 'index.html'), 'utf8').replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, ruta) => {
        hoja = resolve(dist, ruta.slice(conf.base.length));
        return `<style>${readFileSync(hoja, 'utf8').trim()}</style>`;
      });
      const vacio = '<div id="root"></div>';
      if (!hoja || !base.includes(vacio)) throw new Error('pagina-armada: index.html no tiene la hoja de estilos o <div id="root"></div>');
      rmSync(hoja);

      const escribir = (id, archivo, datos) => {
        // React pone adelante los pedidos anticipados de las fotos de arriba: van en el <head>.
        const [, precargas, pagina] = dibujar(id).match(/^((?:<link[^>]*>)*)([^]*)$/);
        const destino = resolve(dist, archivo);
        mkdirSync(dirname(destino), { recursive: true });
        writeFileSync(destino, conDatos(base, datos).replace('</head>', () => `${precargas}\n</head>`).replace(vacio, () => `<div id="root">${pagina}</div>`));
      };
      for (const [id, p] of Object.entries(paginas)) escribir(id, `${p.ruta}index.html`, p);
      escribir('perdida', '404.html', perdida);

      const direcciones = Object.values(paginas).map((p) => `  <url><loc>${SITIO}${p.ruta}</loc></url>`).join('\n');
      writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${direcciones}\n</urlset>\n`);
    },
  };
}
