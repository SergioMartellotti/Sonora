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
| Qué secciones existen y sus variantes | `src/sections/registro.js` |
| Qué se ve la primera vez | `configInicial` en `src/sections/registro.js` |
| Colores y estilos | `src/app.css` (la paleta está arriba de todo) |
| Cada sección | `src/sections/*.jsx` |
| El logo, las hojas y los íconos | `src/sections/marca.jsx` |
| El panel de opciones | `src/editor/Panel.jsx` |

## Cambiar una foto

1. Poné dos archivos en `public/img/fotos`: `nombre.webp` y `nombre-2x.webp` (la misma foto, más grande).
2. Cargá su medida en `MEDIDAS`, en `src/content.js`.
3. Usá ese nombre en el trabajo, servicio o sección que corresponda, también en `src/content.js`.

Lo que el sitio ya no usa está en `material/`, que no se sube a GitHub.

## El panel de opciones

El botón «Opciones» (abajo a la derecha) o `?editar` en la dirección abren el panel. Ahí se prende y apaga cada sección, se
cambia el orden y se elige el diseño de las que tienen variantes. La elección queda guardada solo en ese navegador.

- **Copiar elección:** copia la configuración como texto, para mandarla por WhatsApp o mail.
- **Pegar elección:** carga una configuración que te mandaron.
- Cuando el cliente decide, pegá esa configuración en `configInicial` y poné `MOSTRAR_PANEL = false` en `src/App.jsx`.

## Sumar una sección

1. Creá `src/sections/MiSeccion.jsx` (copiá una parecida, por ejemplo `Maderas.jsx`).
2. Si tiene variantes, recibí `variante` como prop y devolvé un diseño distinto para cada una.
3. Agregala en `src/sections/registro.js`: en `secciones`, en `configInicial.orden` y en `configInicial.activas`.
4. Sus textos van en `src/content.js`.
5. Si usa `window`, `document` o `localStorage`, que sea dentro de un `useEffect`: la página se arma al compilar, sin navegador.

## Sonora Cultural

La próxima fecha se carga en `cultural.proxima`, en `src/content.js` (hay un ejemplo comentado). Mientras esté en `null`, la
sección muestra las últimas noches y un botón al Instagram @culturalsonora.
