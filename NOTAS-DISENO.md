# Sonora Diseño: notas de diseño

Sitio de la carpintería de Cristian Álvarez, en Mercedes (Buenos Aires). Son cinco páginas en React + Vite, con un panel de
opciones para probar secciones y diseños. El manejo de todos los días (textos, fotos, panel) está en `LEEME.md`.

## Cómo verlo

- En desarrollo: `npm run dev` dentro de la carpeta, o `sonora` en `webs/.claude/launch.json` (puerto 5430).
- Como queda publicado: `npm run build` y después `sonora-publicado` (puerto 4430).
- Se publica en `sergiomartellotti.github.io/Sonora/` con GitHub Actions al subir a `main`.
- La rama `backup` guarda la versión anterior, de una sola página (diciembre de 2026).

## De dónde sale la estética

Del sistema gráfico nuevo del taller (2026, de Agustina Morales): tarjeta personal, posteos, etiquetas y objetos. La idea
es que la web parezca otra pieza de ese juego, no una plantilla de carpintería.

- **La copa del árbol** es la decoración, como en la tarjeta. Está en vector (`src/sections/marca.jsx`), trazada sobre el
  logo original: son trece hojas sueltas y completas, que crecen desde donde nacen. Aparece en la portada, en el cuadro
  verde de Trabajos y en el pie.
- **La línea fina corrida** detrás de la foto va solo en Trabajo destacado (y en Servicios, si se prende).
- **La regla de carpintero** marca los tres pasos del proceso, con siete marcas largas por paso.
- **Las líneas de cocina** son un fichero: el nombre elegido se une a su ficha. Donde el catálogo no tiene foto se muestran
  las placas, con el tono medido y una veta gris por encima. Es la misma pieza en el inicio y en la página de Cocinas.
- **El plano** está calcado sobre una foto real del taller, la de la cocina con barra. Es crema sobre verde hondo, los
  colores de la tarjeta, y no un plano azul de arquitecto. Las aperturas de los muebles siguen el mismo trazo.
- **Sonora Cultural** tiene su propia estética, la de sus afiches: papel, petróleo, marco amarillo y Bree Serif.
- Un solo redondeo (3 px, como un canto apenas matado). Sin sombras de adorno, sin degradados y sin rótulos en mayúsculas.

## Paleta y tipografías

| Color | Uso |
| --- | --- |
| Papel `#fbf6ea` | fondo |
| Crema `#f1e1bf` | portada, menú y líneas de cocina |
| Arena `#dcc597` | objetos y pedido de presupuesto |
| Ficha `#fffdf7` | tarjetas y visor |
| Verde `#4b6a3b` | botones y enlaces |
| Verde hondo `#324826` | plano, aperturas y pie |
| Marrón `#3d2812` | títulos |
| Tinta `#4a3b28` | texto |
| Papel de afiche `#f2e9c6`, petróleo `#205a69` y amarillo `#f0b429` | solo Sonora Cultural |

- **Libre Baskerville** en los títulos: es la letra del logo.
- **Montserrat** en el texto: es la de la tarjeta.
- **Bree Serif** solo en Sonora Cultural: es la de sus afiches.
- En los títulos, «a», «de» o «en» no quedan solas al final de un renglón: `unir`, en `src/sections/ui.jsx`, las pega a la
  palabra que sigue.

## Páginas

Cada una tiene su dirección, su título para los buscadores y su lugar en el menú. Se definen en `src/paginas.js`, y qué
secciones lleva cada una, en `src/sections/registro.js`.

| Página | Secciones |
| --- | --- |
| Inicio | Portada, trabajo destacado, el catálogo de cocinas, los tres pasos, el plano y Sonora Cultural |
| Trabajos (`trabajos/`) | Los trabajos por tipo de mueble, con visor de fotos, y la franja de Objetos Sonora |
| Cocinas (`cocinas/`) | El catálogo de ocho líneas, cuatro maneras de abrir, la tabla para compararlas, y el pedido de presupuesto con el catálogo en PDF |
| Cultural (`cultural/`) | Cómo es una noche y las últimas dos, con sus afiches |
| Contacto (`contacto/`) | Formulario que arma el mensaje de WhatsApp, los datos y las preguntas frecuentes |

Los teléfonos, el mail y las redes están en el pie de todas. Una dirección que no existe muestra una página propia
(`404.html`) con links para seguir.

**Cómo se repartió.** El inicio tenía diez secciones y Trabajos, Destacado y Servicios mostraban casi lo mismo.

- Trabajos y Servicios son ahora una sola cosa: cada tipo de mueble con su descripción, su link para consultar y sus
  fotos. Son tres filas iguales: cocinas, placares, y escritorios, vanitorios y más. En la última hay una sola foto, y el
  cuadro verde completa la fila. En el inicio queda solo el destacado.
- El catálogo está en el inicio y en Cocinas, que suma lo que el inicio no tiene: las aperturas, la tabla, qué mandar para
  pedir un presupuesto y el PDF. Cada línea tiene una dirección propia para compartir (`cocinas/#japandi`).
- Objetos Sonora es una franja al final de Trabajos, hasta que haya productos.
- El cierre verde «¿Empezamos a diseñar tu próximo mueble?» se sacó: el botón de WhatsApp ya está en el menú y en la portada.

Siguen en el panel, apagadas: Frase del taller, Servicios, Terminaciones y las versiones grandes de Trabajos y Objetos.

**En el celular:** la foto va arriba, el botón de WhatsApp queda fijo abajo (se esconde cuando ya hay otro a la vista), las
flechas del destacado están siempre visibles y las fotos se pasan con el dedo.

**La portada** ocupa justo la primera pantalla en cualquier monitor apaisado. La foto crece hasta 720 px de alto: con más, el
título pasa a cuatro renglones.

## El catálogo en PDF

`public/catalogo-cocinas-sonora.pdf`: seis hojas A4 que salen de `catalogo.html` y de los textos de `src/content.js` (cómo
rehacerlo, en `LEEME.md`). Reemplaza en la web al PDF que mandó Cristian, por tres motivos: a siete de las ocho líneas les
faltaba la foto (quedaba un recuadro vacío), la numeración pasaba de «Página 5 de 5» a «Página 6 de 6», y usaba los colores y
la letra anteriores. Los datos de cada línea son los mismos. Donde faltaba la foto van las placas.

## El plano

«Lo que ves en el plano es lo que se instala»: se arrastra una línea y el dibujo se convierte en la foto.

- El dibujo es un SVG (`src/sections/PlanoCocina.jsx`) calcado punto por punto sobre `cocina-barra.webp`, con la misma
  medida que la foto. Si cambia la foto o su encuadre, hay que volver a calcarlo.
- **Las medidas son PROVISORIAS.** Están calculadas a ojo sobre la foto, y la página dice que son aproximadas. Se cambian en
  `plano.medidas`, en `src/content.js`; una vacía no se dibuja.
- Las letras del dibujo son las de la lista. Al pasar el mouse por una, se marca esa parte.
- La primera vez que se ve, la línea va sola del plano hasta el medio, para que se entienda que se mueve. Funciona con
  mouse, dedo y teclado.

## Animación

Está en `src/revelar.js` y al final de `src/app.css`:

- los textos se aclaran, las fotos se abren como una puerta corrediza, la línea fina se dibuja y las hojas crecen;
- al pasar de una página a otra desde un link, lo de arriba también entra. Al volver con el botón Atrás, no: la página
  aparece en el lugar donde se la había dejado;
- si se pasa rápido (arrastrando la barra o con un envión en el celular), todo se muestra sin animación y con una pantalla de
  anticipación: si no, se vería la página vacía;
- el desplazamiento suave se prende recién con la página lista: antes, un link directo a una sección quedaba corrido;
- con «reducir movimiento» del sistema no se anima nada;
- el recorte de las fotos va en lo de adentro y no en la pieza que se vigila: si no, el navegador cree que está fuera de
  pantalla y nunca aparece.

## Cómo carga

`pagina-armada.js` dibuja cada página al compilar y la deja escrita en su carpeta (`dist/trabajos/index.html` y las demás), con
los estilos adentro. El celular la muestra antes de que cargue el JavaScript y los buscadores leen los textos. También arma
`404.html` y `sitemap.xml`. Pasar de una a otra no recarga el sitio: de eso se ocupa `src/rutas.js`, sin librerías.

Medido con un celular de gama media simulado en 4G lento (23/12/2026): el primer texto pasó de unos 3 segundos a poco más
de 1, y la foto principal, de 3,4 a cerca de 1,5.

Con conexión lenta hay un segundo en el que la página se ve pero los botones todavía no responden. Si alguien toca el menú en
ese momento, el toque se guarda y se repite solo (está en `index.html` y en `src/App.jsx`).

Si se agrega un componente que usa `window`, `document` o `localStorage`, tiene que hacerlo dentro de un `useEffect`: al
compilar no hay navegador.

## En qué navegadores se probó

En Edge (el mismo motor que Chrome), de 320 a 2560 px de ancho, con mouse, teclado y toques simulados. En Firefox, a 1920 px,
con mouse, teclado y arrastrando la barra de desplazamiento. Falta mirarlo en teléfonos de verdad, sobre todo en un iPhone.

## Qué se probó y se descartó

- **El primer diseño** (kit de taste-skill, foto de stock y colores de madera genéricos): se reemplazó por la marca real.
  El kit quedó en `material/kit-anterior`.
- **Carrusel que se mueve solo:** giraba sin parar y distraía. Sergio pidió borrarlo.
- **Hojas de fondo como imagen:** quedaban cortadas en línea recta. Ahora son vector, siempre enteras.
- **Todo en una sola página:** con diez secciones, el inicio medía más de diez pantallas. Ahora son seis.
- **Un muestrario corto en el inicio** (solo las placas de cada línea): a Sergio no le gustó. Va el catálogo completo.
- **Escritorios y vanitorios en media fila cada uno:** quedaban desparejos con las otras filas, y vanitorios no tiene fotos.
- **Una página aparte para Servicios:** repetía las fotos de Trabajos. Se unieron.
- **Otros diseños de Sonora Cultural y de Proceso:** quedó el afiche con tres fotos, y Proceso con fotos.
- **«Antes y después» con dos fotos distintas:** no eran del mismo lugar. El visor acepta una etiqueta por foto, así que
  alcanza con cargar un antes y un después reales.
- **Fotos generadas o de stock para las líneas sin foto:** se verían como trabajos del taller sin serlo. Van las placas.

## De dónde salen las fotos

| Qué | Origen | Permiso |
| --- | --- | --- |
| Trabajos, Cristian e instalación | Instagram @sonora.diseno | del cliente |
| Noches en el taller | Instagram @culturalsonora | del cliente |
| Afiches de las noches (14 de noviembre y 17 de octubre) | Instagram @culturalsonora | del cliente |
| Músico con guitarra | Nahuel Ignacio, en @culturalsonora | **falta pedirlo**; lleva el crédito |
| Línea clásica y frentes oscuros | catálogo de cocinas 2026 | confirmar que sean propias |
| Objetos con la marca | sistema gráfico 2026, Agustina Morales | son maquetas, no fotos de productos |
| Vetas de las placas | generadas por código | propias |

- Las fotos de Instagram son de 640 px. Se ampliaron y se les limpió el ruido, pero conviene cambiarlas por las originales:
  dos archivos por foto en `public/img/fotos` (`nombre.webp` y `nombre-2x.webp`) y la medida en `MEDIDAS`, en `content.js`.
- Las aperturas son dibujos propios, hechos a partir de lo que dice el catálogo de cada línea.
- Los tonos de las placas Faplac se midieron sobre las muestras de https://marmoleria1930.com.ar/faplac/. Los que no
  estaban ahí son aproximados.
- El ícono de WhatsApp es de Bootstrap Icons (licencia MIT).

## Qué falta del cliente

- Las medidas reales de la cocina con barra o, mejor, el plano que se hizo para ese trabajo.
- La dirección del taller y los horarios, si quiere mostrarlos. Hoy dice «Mercedes, Buenos Aires».
- Fotos originales, en buena resolución, y alguna de un vanitorio (hoy ese tipo de mueble no tiene fotos).
- Fotos de cocinas hechas con cada línea: hoy solo la clásica tiene.
- Revisar «Cuatro maneras de abrir»: la explicación de cada una y qué líneas la usan (`aperturas` en `content.js`).
- Confirmar qué necesita para pasar un presupuesto. La lista de Cocinas es PROVISORIA (`pedido` en `content.js`).
- Aprobar el PDF nuevo.
- Fotos de un mismo lugar antes y después, si quiere mostrarlas.
- Confirmar que las dos fotos de «Placar con barral que baja» son del mismo placar.
- Revisar los textos de los trabajos: están escritos mirando las fotos.
- Confirmar los tonos aproximados: Blanco Soft, Blanco Mate, Arena, Concreto Metropolitan y las lacas.
- Permiso de Nahuel Ignacio para su foto.
- La próxima fecha de Sonora Cultural (`cultural.proxima` en `content.js`).
