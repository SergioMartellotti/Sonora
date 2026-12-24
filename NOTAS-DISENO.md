# Sonora Diseño: notas de diseño

Sitio de la carpintería de Cristian Álvarez, en Mercedes (Buenos Aires). Es una sola página en React + Vite, con un panel
de opciones para probar secciones y diseños. El manejo de todos los días (textos, fotos, panel) está en `LEEME.md`.

## Cómo verlo

- En desarrollo: `npm run dev` dentro de la carpeta, o `sonora` en `webs/.claude/launch.json` (puerto 5430).
- Como queda publicado: `npm run build` y después `sonora-publicado` (puerto 4430).
- Se publica en `sergiomartellotti.github.io/Sonora/` con GitHub Actions al subir a `main`.
- **La rama `experimental` tiene el rediseño** (diciembre de 2026). No se publica hasta unirla a `main`.

## De dónde sale la estética

Del sistema gráfico nuevo del taller (2026, de Agustina Morales): tarjeta personal, posteos, etiquetas y objetos. La idea
es que la web parezca otra pieza de ese juego, no una plantilla de carpintería.

- **La copa del árbol** es la decoración, como en la tarjeta. Está en vector (`src/sections/marca.jsx`), trazada sobre el
  logo original: son trece hojas sueltas y completas, que crecen desde donde nacen. Aparece en la portada, en el cuadro
  verde de Trabajos, en la frase y en el cierre.
- **La línea fina corrida** detrás de la foto va solo en Trabajo destacado y en Servicios.
- **La regla de carpintero** marca los tres pasos del proceso, con siete marcas largas por paso.
- **Las líneas de cocina** son un fichero: el nombre elegido se une a su ficha. Donde el catálogo no tiene foto se muestran
  las placas, con el tono medido y una veta gris por encima.
- **Sonora Cultural** tiene su propia estética, la de sus afiches: papel, petróleo, marco amarillo y Bree Serif.
- Un solo redondeo (3 px, como un canto apenas matado). Sin sombras de adorno, sin degradados y sin rótulos en mayúsculas.

## Paleta y tipografías

| Color | Uso |
| --- | --- |
| Papel `#fbf6ea` | fondo |
| Crema `#f1e1bf` | portada, menú y líneas de cocina |
| Arena `#dcc597` | objetos |
| Ficha `#fffdf7` | tarjetas y visor |
| Verde `#4b6a3b` | botones, enlaces y cierre |
| Verde hondo `#324826` | bandas, frase y pie |
| Marrón `#3d2812` | títulos |
| Tinta `#4a3b28` | texto |
| Petróleo `#205a69` y amarillo `#f0b429` | solo Sonora Cultural |

- **Libre Baskerville** en los títulos: es la letra del logo.
- **Montserrat** en el texto: es la de la tarjeta.
- **Bree Serif** solo en Sonora Cultural: es la de sus afiches.
- En los títulos, «a», «de» o «en» no quedan solas al final de un renglón: `unir`, en `src/sections/ui.jsx`, las pega a la
  palabra que sigue.

## Secciones

| Sección | Qué tiene |
| --- | --- |
| Portada | Texto y foto lado a lado, con la copa por detrás y la firma de Cristian |
| Trabajos terminados | Seis trabajos. Cada foto abre el visor. El cuadro verde completa la última fila |
| Trabajo destacado | Tres trabajos con flechas, dos fotos cada uno y la banda verde encima |
| Qué hacemos | Cinco servicios con ícono. Al pasar cambia la foto; al tocar se abre el visor |
| Ocho líneas de cocina | El catálogo 2026. En la compu entra en una pantalla; en el celular cada línea se despliega |
| Frase | Se enciende palabra por palabra al bajar |
| De la idea al resultado final | Los tres pasos, con fotos |
| Objetos Sonora | Próximamente: buzos, gorra, mate, delantal, remera, libreta, llavero y regla |
| Sonora Cultural | Estilo afiche, con tres fotos dentro del marco amarillo |
| Preguntas frecuentes | Cinco |
| Cierre y pie | WhatsApp, teléfono, Instagram y mail |

Apagadas, para prender desde el panel: **Terminaciones** y **Formulario a WhatsApp**.

**En el celular:** la foto va arriba, el botón de WhatsApp queda fijo abajo (se esconde cuando ya hay otro a la vista), las
flechas del destacado están siempre visibles y las fotos se pasan con el dedo.

## Animación

Está en `src/revelar.js` y al final de `src/app.css`:

- los textos se aclaran, las fotos se abren como una puerta corrediza, la línea fina se dibuja y las hojas crecen;
- al tocar un link del menú, la sección vuelve a entrar;
- si se pasa rápido (arrastrando la barra o con un envión en el celular), todo se muestra sin animación y con una pantalla de
  anticipación: si no, se vería la página vacía;
- el desplazamiento suave se prende recién con la página lista: antes, un link directo a una sección quedaba corrido;
- con «reducir movimiento» del sistema no se anima nada;
- el recorte de las fotos va en lo de adentro y no en la pieza que se vigila: si no, el navegador cree que está fuera de
  pantalla y nunca aparece.

## Cómo carga

`pagina-armada.js` dibuja la página al compilar y la deja escrita en `dist/index.html`, con los estilos adentro. El celular
la muestra antes de que cargue el JavaScript y los buscadores leen los textos. Medido con un celular de gama media simulado
en 4G lento (23/12/2026): el primer texto pasó de unos 3 segundos a poco más de 1, y la foto principal, de 3,4 a cerca de 1,5.

Si se agrega un componente que usa `window`, `document` o `localStorage`, tiene que hacerlo dentro de un `useEffect`: al
compilar no hay navegador.

## En qué navegadores se probó

En Edge (el mismo motor que Chrome), de 360 a 2560 px de ancho, con mouse, teclado y toques simulados. En Firefox, a 1920 px,
con mouse, teclado y arrastrando la barra de desplazamiento. Falta mirarlo en teléfonos de verdad, sobre todo en un iPhone.

## Qué se probó y se descartó

- **El primer diseño** (kit de taste-skill, foto de stock y colores de madera genéricos): se reemplazó por la marca real.
  El kit quedó en `material/kit-anterior`.
- **Carrusel que se mueve solo:** giraba sin parar y distraía. Sergio pidió borrarlo.
- **Hojas de fondo como imagen:** quedaban cortadas en línea recta. Ahora son vector, siempre enteras.
- **Otros diseños de Sonora Cultural y de Proceso:** quedó el afiche con tres fotos, y Proceso con fotos.
- **«Antes y después» con dos fotos distintas:** no eran del mismo lugar. El visor acepta una etiqueta por foto, así que
  alcanza con cargar un antes y un después reales.
- **Fotos generadas o de stock para las líneas sin foto:** se verían como trabajos del taller sin serlo. Van las placas.

## De dónde salen las fotos

| Qué | Origen | Permiso |
| --- | --- | --- |
| Trabajos, Cristian e instalación | Instagram @sonora.diseno | del cliente |
| Noches en el taller | Instagram @culturalsonora | del cliente |
| Músico con guitarra | Nahuel Ignacio, en @culturalsonora | **falta pedirlo**; lleva el crédito |
| Línea clásica y frentes oscuros | catálogo de cocinas 2026 | confirmar que sean propias |
| Objetos con la marca | sistema gráfico 2026, Agustina Morales | son maquetas, no fotos de productos |
| Vetas de las placas | generadas por código | propias |

- Las fotos de Instagram son de 640 px. Se ampliaron y se les limpió el ruido, pero conviene cambiarlas por las originales:
  dos archivos por foto en `public/img/fotos` (`nombre.webp` y `nombre-2x.webp`) y la medida en `MEDIDAS`, en `content.js`.
- Los tonos de las placas Faplac se midieron sobre las muestras de https://marmoleria1930.com.ar/faplac/. Los que no
  estaban ahí son aproximados.
- El ícono de WhatsApp es de Bootstrap Icons (licencia MIT).

## Qué falta del cliente

- Fotos originales, en buena resolución, y una de un vanitorio (hoy ese servicio abre WhatsApp).
- Fotos de un mismo lugar antes y después, si quiere mostrarlas.
- Confirmar que las dos fotos de «Placar con barral que baja» son del mismo placar.
- Revisar los textos de los trabajos: están escritos mirando las fotos.
- Confirmar los tonos aproximados: Blanco Soft, Blanco Mate, Arena, Concreto Metropolitan y las lacas.
- Permiso de Nahuel Ignacio para su foto.
- La próxima fecha de Sonora Cultural (`cultural.proxima` en `content.js`).
