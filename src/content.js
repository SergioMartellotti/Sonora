// Todos los textos y fotos de la página, en un solo lugar.
// Para cambiar un texto, editalo acá: los componentes lo leen de este archivo.
// Cada foto acepta: srcMovil (otra foto para celular), pos y posMovil (qué parte queda a la vista, 'x% y%').
// Fotos: del Instagram de @sonora.diseno y @culturalsonora (miniaturas de 640 px; cambiar por los originales).

// BASE: la carpeta donde se publica la web (en GitHub Pages no es la raíz del dominio).
const BASE = import.meta.env.BASE_URL;
const IG = BASE + 'img/instagram/';
const MARCA = BASE + 'img/marca/';
// Para las galerías del visor: f('archivo.jpg', 'descripción', 'etiqueta opcional, p. ej. Antes / Después')
const f = (archivo, alt, etiqueta) => ({ src: IG + archivo, alt, etiqueta });

export const marca = {
  nombre: 'Sonora',
  nombreCompleto: 'Sonora Diseño',
  lema: 'Diseño y realización de muebles a medida.',
  logo: MARCA + 'sonora-arbol.png',          // el árbol del logo nuevo (sistema gráfico 2026)
  logoPalabra: MARCA + 'sonora-palabra.png', // la palabra "sonora" del logo
  hojas: MARCA + 'ramo.svg',                // hojas del sistema gráfico, para decorar
  email: 'sonoradiseno@gmail.com',
  telefono: '2324 687864',
  zona: 'Mercedes, Buenos Aires',
  // Número de WhatsApp en formato internacional, solo dígitos (confirmado en el catálogo y la tarjeta).
  whatsapp: '5492324687864',
  mensajeWhatsapp: 'Hola Sonora, quiero consultar por un mueble a medida',
  accion: 'Escribir por WhatsApp',
  instagram: 'https://www.instagram.com/sonora.diseno/',
};

export function linkWhatsapp(texto = marca.mensajeWhatsapp) {
  const base = marca.whatsapp ? `https://wa.me/${marca.whatsapp}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(texto)}`;
}

export const hero = {
  antetitulo: 'Diseño y realización de muebles a medida',
  hojas: MARCA + 'ramo.svg',
  titulo: 'Cocinas y placares a medida en Mercedes',
  bajada: 'Diseñamos, fabricamos e instalamos muebles a medida. De la idea al resultado final, con la misma persona en cada paso.',
  secundario: 'Ver los trabajos',
  foto: {
    src: IG + 's10.jpg', ancho: 360, alto: 640, pos: '50% 55%',
    alt: 'Cocina con alacenas símil madera, bajo mesadas blancos y mesada de granito',
    // En celular: otra foto, vertical, y qué parte queda a la vista
    srcMovil: IG + 's11.jpg', posMovil: '50% 40%',
  },
};

export const trabajos = {
  titulo: 'Trabajos terminados.',
  tituloGris: 'Cada uno pensado para su espacio.',
  items: [
    { id: 'salvia',
      galeria: [f('s11.jpg', 'Cocina verde salvia terminada', 'Terminada'), f('s12.jpg', 'Detalle de las alacenas verde salvia y el estante abierto', 'Detalle')], titulo: 'Cocina verde salvia', detalle: 'Alacenas verdes y bajo mesadas símil madera', categoria: 'Cocinas',
      src: IG + 's11.jpg', ancho: 'apaisada', alt: 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas símil madera' },
    { id: 'barra',
      galeria: [f('s09.jpg', 'Cocina con barra de madera maciza', 'Terminada'), f('s10.jpg', 'La misma cocina desde otro ángulo, con las alacenas hasta el techo', 'Otro ángulo')], titulo: 'Cocina con barra', detalle: 'Barra de madera maciza y alacenas hasta el techo', categoria: 'Cocinas',
      src: IG + 's09.jpg', ancho: 'apaisada', alt: 'Cocina blanca con alacenas símil madera y una barra de madera maciza' },
    { id: 'vanitorio',
      galeria: [f('s05.jpg', 'Vanitorio con luz cálida', 'Terminado'), f('s04.jpg', 'Detalle del bajo mesada de madera y la bacha', 'Detalle')], titulo: 'Vanitorio con luz', detalle: 'Mueble bajo bacha y estante con tira LED', categoria: 'Baños',
      src: IG + 's05.jpg', ancho: 'apaisada', alt: 'Vanitorio de madera clara con bacha de apoyo, revestimiento de mármol y luz cálida' },
    { id: 'placar',
      galeria: [f('s07.jpg', 'Cristian armando el interior del placar', 'Durante la obra'), f('s02.jpg', 'El placar terminado, con barral, estantes y cajonera', 'Terminado')], titulo: 'Placar con cajonera', detalle: 'Barral, estantes y seis cajones', categoria: 'Placares',
      src: IG + 's02.jpg', ancho: 'vertical', alt: 'Placar blanco abierto con barral, estantes, cajonera y espacio para el televisor' },
    { id: 'alacenas',
      galeria: [f('s12.jpg', 'Alacenas verde salvia sobre el estante abierto', 'Detalle'), f('s11.jpg', 'La cocina completa', 'La cocina completa')], titulo: 'Alacenas y estante abierto', detalle: 'Frentes verdes con tiradores de madera', categoria: 'Cocinas',
      src: IG + 's12.jpg', ancho: 'vertical', alt: 'Alacenas verde salvia sobre un estante abierto de madera y bajo mesadas con cajones' },
    { id: 'escritorio',
      galeria: [f('s03.jpg', 'Escritorio blanco con cajonera', 'Terminado')], titulo: 'Escritorio con cajonera', detalle: 'Tapa volada y cajonera de tres cajones', categoria: 'Muebles',
      src: IG + 's03.jpg', ancho: 'vertical', alt: 'Escritorio blanco con cajonera bajo un mueble de estantes en el taller' },
  ],
};

// Trabajo destacado: se pasa de uno a otro con las flechas. Revisar textos con el cliente.
export const destacado = {
  antetitulo: 'Proyectos',
  titulo: 'Trabajo destacado',
  items: [
    { proyecto: 'Cocina verde salvia', lugar: 'Mercedes, Bs. As.', estado: 'Terminado e instalado',
      descripcion: 'Alacenas verde salvia con tiradores de madera, un estante abierto para lo de todos los días y bajo mesadas símil madera. Una cocina con color que sigue siendo cálida.',
      src: IG + 's11.jpg', pos: '50% 45%', alt: 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas símil madera' },
    { proyecto: 'Cocina con barra', lugar: 'Mercedes, Bs. As.', estado: 'Terminado e instalado',
      descripcion: 'Alacenas hasta el techo para ganar guardado y una barra de madera maciza que separa la cocina del comedor sin cerrarla.',
      src: IG + 's09.jpg', pos: '50% 50%', alt: 'Cocina blanca con alacenas símil madera y una barra de madera maciza' },
    { proyecto: 'Placar con cajonera', lugar: 'Mercedes, Bs. As.', estado: 'Terminado e instalado',
      descripcion: 'Un placar pensado de adentro hacia afuera: barral, estantes, seis cajones y lugar para el televisor, todo en un mismo mueble.',
      src: IG + 's02.jpg', pos: '50% 40%', alt: 'Placar blanco abierto con barral, estantes, cajonera y espacio para el televisor' },
  ],
};

// Líneas de cocina: del catálogo "Cocinas a medida en melamina y laqueados" (Sonora, 2026).
export const lineas = {
  antetitulo: 'Catálogo de cocinas',
  titulo: 'Ocho líneas para elegir',
  bajada: 'Trabajamos con tableros Faplac y Egger. Cada línea combina un sistema de apertura, materiales y una estética.',
  hojas: MARCA + 'ramo.svg',
  items: [
    { corto: 'Clásica con tiradores', nombre: 'Clásica contemporánea con tiradores', perfil: 'Funcional y atemporal', apertura: 'Tirador exterior metálico',
      texto: 'Equilibrio entre calidez y practicidad: frentes lisos en tonos madera natural y neutros suaves, con herrajes a la vista de agarre cómodo y firme.',
      materiales: [['Faplac', 'Roble Americano, Lino Chiaro, Blanco Nature.'], ['Egger', 'Roble Hamilton Natural, Blanco Alpino.'], ['Herrajes', 'Tiradores metálicos negro mate o acero cepillado y bisagras de cierre suave.']],
      etiquetas: ['Alta resistencia', 'Ergonomía', 'Atemporal'],
      foto: { src: BASE + 'img/catalogo-cocina.jpg', alt: 'Cocina en L con alacenas blancas, bajo mesadas símil roble y tiradores negros' } },
    { corto: 'Nórdico / escandinavo', nombre: 'Nórdico / escandinavo', perfil: 'Luminoso y cálido', apertura: 'Tirador fino o perfil discreto',
      texto: 'Luminosidad, amplitud y serenidad. Maderas claras de veta suave con blancos puros y detalles mínimos que aprovechan la luz natural.',
      materiales: [['Faplac', 'Roble Escandinavo, Helsinki, Blanco Soft.'], ['Egger', 'Roble Gladstone Arena, Gris Cachemir.'], ['Herrajes', 'Tiradores finos o perfiles discretos con correderas telescópicas.']],
      etiquetas: ['Luminoso', 'Vetas naturales', 'Acogedor'] },
    { corto: 'Minimalista push-open', nombre: 'Minimalista push-open, sin tiradores', perfil: 'Monolítico y depurado', apertura: 'Expulsión por presión',
      texto: 'Superficies continuas, sin cortes. Las puertas se abren con un toque y quedan bloques limpios, fáciles de mantener.',
      materiales: [['Faplac', 'Seda Giorno, Blanco Mate, Grafito.'], ['Egger', 'PerfectSense Mate Blanco Alpino, Gris Topo.'], ['Herrajes', 'Sistemas push-open y cajones de extracción total oculta.']],
      etiquetas: ['Líneas puras', 'Apertura por presión', 'Moderno'] },
    { corto: 'Gola de aluminio', nombre: 'Contemporánea con perfil gola de aluminio', perfil: 'Moderno y ergonómico', apertura: 'Garganta continua metálica',
      texto: 'Una garganta continua de aluminio permite abrir puertas y cajones sin tocar el frente, así no quedan marcas de uso.',
      materiales: [['Faplac', 'Teka Ártico, Gris Humo, Negro Profundo.'], ['Egger', 'Roble Halifax Tabaco, Gris Antracita.'], ['Herrajes', 'Perfil gola tipo J y C en aluminio negro mate, natural o bronce.']],
      etiquetas: ['Sin manijas', 'Aluminio anodizado', 'Alta gama'] },
    { corto: 'Gola en madera y varillado', nombre: 'Gola en madera y detalles varillados', perfil: 'Orgánico y protagonista', apertura: 'Garganta oculta en madera',
      texto: 'Calidez artesanal con estética actual: gargantas revestidas en madera y frentes varillados, ideales para islas y penínsulas.',
      materiales: [['Faplac', 'Paraíso Natural, Nocce Milano, Arena.'], ['Egger', 'Roble Kendal Natural, Nogal Pacífico.'], ['Detalles', 'Varillado vertical en madera o melamina sincronizada y luz LED cálida.']],
      etiquetas: ['Textura varillada', 'Calidez orgánica', 'Diseño de autor'] },
    { corto: 'Moldurada laqueada', nombre: 'Clásica moldurada y laqueada', perfil: 'Clásico elegante, estilo Shaker', apertura: 'Tirador tipo copa o barral',
      texto: 'Puertas con marco rebajado, estilo Shaker, terminadas en laca poliuretánica satinada de tacto sedoso.',
      materiales: [['Frentes', 'MDF pantografiado con laca poliuretánica (blanco, verde salvia, visón).'], ['Interiores', 'Melamina Faplac o Egger blanca o lino.'], ['Herrajes', 'Tiradores copa o barral en bronce cepillado, peltre o negro mate.']],
      etiquetas: ['Laca poliuretánica', 'Estilo Shaker', 'Sofisticado'] },
    { corto: 'Japandi', nombre: 'Estilo japandi', perfil: 'Sereno y equilibrado', apertura: 'Fresado oculto o push-open',
      texto: 'La calma japonesa y la calidez escandinava: maderas claras de poro profundo, tonos tierra y mucho orden visual.',
      materiales: [['Faplac', 'Carvalho Mezzo, Seda Notte, Lino Negro.'], ['Egger', 'Fresno Navarra, Cachemir, Pino Aland.'], ['Detalles', 'Tiradores fresados en la madera o apertura oculta con luz indirecta.']],
      etiquetas: ['Armonía', 'Tonos tierra', 'Texturas sincronizadas'] },
    { corto: 'Industrial / urbano', nombre: 'Industrial / urbano', perfil: 'Urbano con carácter', apertura: 'Tirador de hierro negro o gola',
      texto: 'Inspiración loft: texturas tipo hormigón, maderas con nudos marcados y estructuras en hierro negro mate.',
      materiales: [['Faplac', 'Concreto Metropolitan, Roble Dakar, Negro.'], ['Egger', 'Hormigón Chicago gris claro u oscuro, Roble Halifax Natural.'], ['Detalles', 'Alacenas con marco de aluminio negro y vidrio esmerilado o repartido.']],
      etiquetas: ['Efecto hormigón', 'Vidrio y metal', 'Carácter loft'] },
  ],
};

// Productos con la marca: ideas del sistema gráfico nuevo (imágenes de muestra, no fotos de producto).
export const productos = {
  antetitulo: 'Próximamente',
  titulo: 'Objetos Sonora',
  bajada: 'Lo que estamos preparando con la marca nueva: ropa de trabajo, mates y objetos de madera hechos en el taller.',
  accion: 'Preguntar por los productos',
  mensaje: 'Hola Sonora, quiero preguntar por los productos con la marca',
  items: [
    { nombre: 'Buzos y gorra', detalle: 'Verde y arena, con el árbol bordado.', src: MARCA + 'producto-buzos.jpg', alt: 'Dos buzos con capucha, uno verde y otro arena, con el logo de Sonora' },
    { nombre: 'Mate de madera', detalle: 'Torneado, con el logo grabado.', src: MARCA + 'producto-mate.jpg', alt: 'Mate de madera con bombilla y el logo de Sonora grabado' },
    { nombre: 'Regla de madera', detalle: '30 cm, con el logo y las hojas.', src: MARCA + 'producto-regla.jpg', alt: 'Regla de madera de 30 cm con el logo de Sonora', contener: true },
    { nombre: 'Kit del taller', detalle: 'Delantal, remera, libreta y llavero.', src: MARCA + 'producto-kit.jpg', alt: 'Delantal, remera, libreta, llavero y etiquetas con la marca Sonora' },
  ],
};

export const servicios = {
  titulo: 'Qué hacemos',
  bajada: 'Todo se diseña y se fabrica a medida para cada espacio.',
  foto: { src: IG + 's04.jpg', alt: 'Bajo mesada de madera clara con bacha gris y revestimiento de mármol' },
  items: [
    { nombre: 'Cocinas', icono: 'cocina', linea: 'Bajo mesadas, alacenas, barras y estantes abiertos.' , galeria: [f('s11.jpg', 'Cocina verde salvia'), f('s09.jpg', 'Cocina con barra de madera maciza'), f('s12.jpg', 'Alacenas verde salvia'), f('s10.jpg', 'Cocina blanca con alacenas símil madera'), { src: BASE + 'img/catalogo-cocina.jpg', alt: 'Cocina en L con alacenas blancas y bajo mesadas símil roble', etiqueta: 'Catálogo · Línea 01' }] },
    { nombre: 'Placares y vestidores', icono: 'placar', linea: 'Frentes, interiores, cajoneras, barrales y luz.' , galeria: [f('s07.jpg', 'Cristian armando el interior de un placar', 'Durante la obra'), f('s02.jpg', 'Placar terminado con cajonera', 'Terminado')] },
    { nombre: 'Vanitorios', icono: 'vanitorio', linea: 'Muebles de baño a medida, con o sin luz.' , galeria: [f('s05.jpg', 'Vanitorio con luz cálida'), f('s04.jpg', 'Bajo mesada de madera con bacha de apoyo')] },
    { nombre: 'Escritorios y guardado', icono: 'escritorio', linea: 'Escritorios, bibliotecas y muebles para el living.' , galeria: [f('s03.jpg', 'Escritorio blanco con cajonera')] },
    { nombre: 'El diseño del proyecto', icono: 'diseno', linea: 'Te ayudamos a pensar el mueble antes de fabricarlo.' , galeria: [f('s01-foto.jpg', 'Cristian en el estudio, frente a la computadora', '1 · Nos contás la idea'), f('s07.jpg', 'Fabricación en el taller', '2 · Lo fabricamos'), f('s06.jpg', 'Instalación en la casa', '3 · Lo instalamos')] },
  ],
};

export const frase = {
  hojas: MARCA + 'ramo.svg',
  arbol: MARCA + 'sonora-arbol.png',
  etiqueta: 'Cómo trabajamos',
  // La parte entre ** ** se marca con el color de acento.
  texto: 'Trabajamos a medida para que el resultado no solo se vea bien, sino que **funcione en lo cotidiano**.',
};

export const proceso = {
  titulo: 'De la idea al resultado final',
  pasos: [
    { titulo: 'Nos contás la idea', texto: 'Nos mandás fotos y medidas del espacio y pensamos juntos el mueble.',
      src: IG + 's01-foto.jpg', pos: '60% 30%', alt: 'Cristian Álvarez sentado frente a la computadora en el estudio' },
    { titulo: 'Lo diseñamos y fabricamos', texto: 'Definimos materiales, colores y herrajes, y lo armamos en el taller.',
      src: IG + 's07.jpg', pos: '50% 30%', posMovil: '55% 18%', alt: 'Cristian ajustando el interior de un placar con cajones de metal' },
    { titulo: 'Lo instalamos', texto: 'Lo colocamos en tu casa, con la luz y los detalles terminados.',
      src: IG + 's06.jpg', pos: '50% 30%', posMovil: '50% 22%', alt: 'Cristian subido a una escalera, atornillando el techo de un mueble con luz' },
  ],
};

// Componente "Terminaciones" (apagado al inicio). veta: true dibuja vetas de madera en la muestra.
export const maderas = {
  titulo: 'Terminaciones',
  bajada: 'Algunas de las terminaciones de nuestros últimos trabajos.',
  items: [
    { nombre: 'Símil madera', uso: 'Alacenas, placares y vanitorios', tono: '#c9a374', veta: true },
    { nombre: 'Blanco', uso: 'Bajo mesadas y placares luminosos', tono: '#f3f1ec' },
    { nombre: 'Verde salvia', uso: 'Frentes de cocina con color', tono: '#9eab95' },
    { nombre: 'Madera maciza', uso: 'Barras, tapas y estantes', tono: '#b87a3e', veta: true },
  ],
};

export const contacto = {
  titulo: 'Contanos qué querés hacer',
  bajada: 'Completá estos datos y se abre WhatsApp con el mensaje armado.',
  tipos: ['Cocina', 'Placar o vestidor', 'Vanitorio', 'Escritorio o biblioteca', 'Otro'],
};

export const cultural = {
  nombre: 'Sonora Carpintería Cultural',
  logo: BASE + 'img/logo-cultural.png',
  titulo: 'Una vez al mes, el taller se transforma',
  texto: 'Una carpintería que, una vez al mes, se convierte en un lugar para detenerse, escuchar y compartir.',
  ejes: ['Música', 'Comida', 'Encuentro'],
  lugar: 'Mercedes, Bs. As.',
  instagram: 'https://www.instagram.com/culturalsonora/',
  accion: 'Ver las próximas fechas',
  // La próxima fecha: completar cuando se anuncie. Si queda en null, se muestran las últimas.
  proxima: null,
  // proxima: { fecha: '13 DIC', hora: '20 h', artista: 'Nombre', detalle: 'Música en vivo', entrada: '$20.000' },
  ultimas: [
    { fecha: '14 NOV', artista: 'Carlos Aguirre', detalle: 'Música en vivo y comida guaraní' },
    { fecha: '17 OCT', artista: 'Noche Litoraleña 2', detalle: 'Matías Rojas, Franco Brienza, Gonzalo Jesús y Claudio Tejo' },
  ],
  fotos: [
    { src: IG + 'c05.jpg', alt: 'El taller de noche, con público sentado escuchando a un músico' },
    { src: IG + 'c04-musico-nahuel-ignacio.jpg', alt: 'Músico con un instrumento de cuerdas frente a la ventana del taller', credito: 'Foto: Nahuel Ignacio' },
    { src: IG + 'c10-afiche.jpg', alt: 'El patio del taller de noche, con guirnaldas de luces y mesas' },
  ],
};

export const preguntas = {
  titulo: 'Preguntas frecuentes',
  bajada: 'Lo que más nos preguntan antes de encargar.',
  items: [
    { p: '¿Cómo pido un presupuesto?', r: 'Escribinos por WhatsApp con fotos del espacio y medidas aproximadas. Con eso te damos una primera idea y coordinamos para medir.' },
    { p: '¿Hacen el diseño o tengo que llevar el plano?', r: 'Lo diseñamos nosotros. Podés traer una foto de referencia o solo la idea, y la pensamos juntos.' },
    { p: '¿Dónde trabajan?', r: 'El taller está en Mercedes, provincia de Buenos Aires. Consultanos por tu zona.' },
    { p: '¿Qué es Sonora Cultural?', r: 'Una vez al mes el taller abre de noche para escuchar música en vivo, comer y compartir. Las fechas se anuncian en @culturalsonora.' },
  ],
};

export const cierre = {
  titulo: 'Contanos tu idea por WhatsApp',
  bajada: 'Mandanos una foto del espacio y las medidas aproximadas, y te respondemos.',
  creditos: 'Fotos de @sonora.diseno y @culturalsonora · Foto del músico: Nahuel Ignacio · Sistema gráfico: Agustina Morales',
};
