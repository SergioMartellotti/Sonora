# Sonora Diseño (React + Vite)

## Correrlo

```powershell
cd C:\Users\Sergio\Desktop\webs\taller-quelmar
npm install      # solo la primera vez
npm run dev      # abre en http://localhost:5173
```

`npm run build` deja la versión para publicar en `dist/`.

## Dónde está cada cosa

| Qué querés cambiar | Archivo |
| --- | --- |
| Textos, fotos, número de WhatsApp | `src/content.js` |
| Qué secciones existen y sus variantes | `src/sections/registro.js` |
| Qué se ve la primera vez | `configInicial` en `src/sections/registro.js` |
| Colores y estilos propios | `src/app.css` (la paleta está arriba de todo) |
| Cada sección | `src/sections/*.jsx` |
| El panel de opciones | `src/editor/Panel.jsx` |

## El panel de opciones

El botón "Opciones" (abajo a la derecha) o `?editar` en la dirección abren el panel. Ahí se prende y apaga
cada sección, se cambia el orden y se elige el diseño de las que tienen variantes. La elección queda
guardada en ese navegador.

- **Copiar elección**: copia la configuración como texto, para mandarla por WhatsApp o mail.
- **Pegar elección**: carga una configuración que te mandaron.
- Cuando el cliente decide, pegá esa configuración en `configInicial` y poné `MOSTRAR_PANEL = false` en `src/App.jsx`.

## Sumar un componente nuevo

1. Creá `src/sections/MiSeccion.jsx` (copiá uno parecido, por ejemplo `Maderas.jsx`).
2. Si tiene variantes, recibí `variante` como prop y devolvé un diseño distinto para cada una.
3. Agregalo en `src/sections/registro.js`: en `secciones`, en `configInicial.orden` y en `configInicial.activas`.
4. Sus textos van en `src/content.js`.

## Sonora Cultural

La próxima fecha se carga en `cultural.proxima` dentro de `src/content.js` (hay un ejemplo comentado).
Mientras esté en `null`, la sección muestra las últimas noches y un botón al Instagram @culturalsonora.

## Pendiente

- Confirmar el WhatsApp: `5492324687864` sale del afiche de Sonora Cultural (`marca.whatsapp` en `src/content.js`).
- Las fotos son miniaturas de Instagram (640 px) en `public/img/instagram`: conviene pedir los originales.
- La foto del músico es de Nahuel Ignacio: pedir permiso o mantener el crédito.
- Los textos de los trabajos (títulos y detalles) los escribí mirando las fotos: revisarlos con Cristian.
