# Sonora Diseño (React + Vite)

El diseño, las fotos y lo que falta del cliente están en `NOTAS-DISENO.md`. Acá, el manejo de todos los días.

## Correrlo

```powershell
cd C:\Users\Sergio\Desktop\webs\taller-sonora
npm install      # solo la primera vez
npm run dev      # la dirección aparece en la terminal
```

`npm run build` deja la versión para publicar en `dist/`.

## Dónde está cada cosa

| Qué querés cambiar | Archivo |
| --- | --- |
| Textos, fotos, número de WhatsApp | `src/content.js` |
| Las páginas: dirección, nombre en el menú, título para Google | `src/paginas.js` |
| Qué secciones existen y sus variantes | `src/sections/registro.js` |
| Qué lleva cada página la primera vez | `configInicial` en `src/sections/registro.js` |
| Colores y estilos | `src/app.css` (la paleta está arriba de todo) |
| Cada sección | `src/sections/*.jsx` |
| El logo, las hojas y los íconos | `src/sections/marca.jsx` |
| Las medidas del plano de la cocina | `plano.medidas` en `src/content.js` |
| El dibujo del plano | `src/sections/PlanoCocina.jsx` |
| Los dibujos de las aperturas | `src/sections/Aperturas.jsx` |
| El catálogo en PDF | `catalogo.html` y `src/catalogo/` |
| El panel de opciones | `src/editor/Panel.jsx` |

## Cambiar una foto

1. Poné dos archivos en `public/img/fotos`: `nombre.webp` y `nombre-2x.webp` (la misma foto, más grande).
2. Cargá su medida en `MEDIDAS`, en `src/content.js`.
3. Usá ese nombre en el trabajo, servicio o sección que corresponda, también en `src/content.js`.

Lo que el sitio ya no usa está en `material/`, que no se sube a GitHub.

## Rehacer el catálogo en PDF

Los textos y las placas salen de `lineas`, en `src/content.js`. Si cambia algo ahí:

1. Con `npm run dev` andando, abrí `catalogo.html` en Edge o Chrome (por ejemplo, `http://localhost:5173/catalogo.html`).
2. Ctrl+P, destino «Guardar como PDF», márgenes «Ninguno» y «Gráficos de fondo» marcado.
3. Guardalo en `public/` con el nombre `catalogo-cocinas-sonora.pdf`, encima del anterior.

Para usar otro PDF, alcanza con ponerlo en `public/` con ese mismo nombre. La tapa que se ve en la página es una imagen
aparte: `catalogo-tapa` y `catalogo-pagina`, en `public/img/fotos`. El diseño está en `src/catalogo/`.

## El panel de opciones

El botón «Opciones» (abajo a la derecha) o `?editar` en la dirección abren el panel. Muestra las secciones de la página que
estás viendo: ahí se prenden, se apagan, se cambia el orden y se elige el diseño de las que tienen variantes. La elección
queda guardada solo en ese navegador.

- **Copiar elección:** copia la configuración de todas las páginas como texto, para mandarla por WhatsApp o mail.
- **Pegar elección:** carga una configuración que te mandaron.
- Cuando el cliente decide, pegá esa configuración en `configInicial` y poné `MOSTRAR_PANEL = false` en `src/App.jsx`.

## Sumar una sección

1. Creá `src/sections/MiSeccion.jsx` (copiá una parecida, por ejemplo `Maderas.jsx`).
2. Si tiene variantes, recibí `variante` como prop y devolvé un diseño distinto para cada una.
3. Agregala en `src/sections/registro.js`: en `secciones` y en la página donde va, dentro de `configInicial.paginas`.
4. Sus textos van en `src/content.js`.
5. Si usa `window`, `document` o `localStorage`, que sea dentro de un `useEffect`: la página se arma al compilar, sin navegador.

## Sumar una página

1. Agregala en `src/paginas.js`, con su `ruta` (terminada en `/`), su nombre en el menú, su título y su descripción.
2. Elegí sus secciones en `configInicial.paginas`, en `src/sections/registro.js`, con el mismo nombre.

Con eso aparece en el menú y en el pie, y al compilar queda en su carpeta.

## Si se pasa a un dominio propio

Hay que cambiar tres cosas: `base` en `vite.config.js` (pasa a `'/'`), `SITIO` en `src/paginas.js` y las direcciones de
`index.html`.

## Sonora Cultural

La próxima fecha se carga en `cultural.proxima`, en `src/content.js` (hay un ejemplo comentado). Mientras esté en `null`, la
sección muestra las últimas noches y un botón al Instagram @culturalsonora. Los afiches de su página están en `cultural.noches`.
