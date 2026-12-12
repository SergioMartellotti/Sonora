// Todos los textos y fotos de la página, en un solo lugar.
// Para cambiar un texto, editalo acá: los componentes lo leen de este archivo.
// Cada foto acepta: srcMovil (otra foto para celular), pos y posMovil (qué parte queda a la vista, 'x% y%').
// Fotos: del Instagram de @sonora.diseno y @culturalsonora (miniaturas de 640 px; cambiar por los originales).

// BASE: la carpeta donde se publica la web (en GitHub Pages no es la raíz del dominio).
const BASE = import.meta.env.BASE_URL;
const IG = BASE + 'img/instagram/';

export const marca = {
  nombre: 'Sonora',
  nombreCompleto: 'Sonora Diseño',
  lema: 'Diseño y realización de muebles a medida. Cocinas y placares.',
  logo: BASE + 'img/logo-sonora.png',
  zona: 'Mercedes, Buenos Aires',
  // Número de WhatsApp en formato internacional, solo dígitos.
  // Sacado del afiche de Sonora Cultural: confirmar que sea el de los muebles.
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
    { id: 'salvia', titulo: 'Cocina verde salvia', detalle: 'Alacenas verdes y bajo mesadas símil madera', categoria: 'Cocinas',
      src: IG + 's11.jpg', ancho: 'apaisada', alt: 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas símil madera' },
    { id: 'barra', titulo: 'Cocina con barra', detalle: 'Barra de madera maciza y alacenas hasta el techo', categoria: 'Cocinas',
      src: IG + 's09.jpg', ancho: 'apaisada', alt: 'Cocina blanca con alacenas símil madera y una barra de madera maciza' },
    { id: 'vanitorio', titulo: 'Vanitorio con luz', detalle: 'Mueble bajo bacha y estante con tira LED', categoria: 'Baños',
      src: IG + 's05.jpg', ancho: 'apaisada', alt: 'Vanitorio de madera clara con bacha de apoyo, revestimiento de mármol y luz cálida' },
    { id: 'placar', titulo: 'Placar con cajonera', detalle: 'Barral, estantes y seis cajones', categoria: 'Placares',
      src: IG + 's02.jpg', ancho: 'vertical', alt: 'Placar blanco abierto con barral, estantes, cajonera y espacio para el televisor' },
    { id: 'alacenas', titulo: 'Alacenas y estante abierto', detalle: 'Frentes verdes con tiradores de madera', categoria: 'Cocinas',
      src: IG + 's12.jpg', ancho: 'vertical', alt: 'Alacenas verde salvia sobre un estante abierto de madera y bajo mesadas con cajones' },
    { id: 'escritorio', titulo: 'Escritorio con cajonera', detalle: 'Tapa volada y cajonera de tres cajones', categoria: 'Muebles',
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

export const servicios = {
  titulo: 'Qué hacemos',
  bajada: 'Todo se diseña y se fabrica a medida para cada espacio.',
  foto: { src: IG + 's04.jpg', alt: 'Bajo mesada de madera clara con bacha gris y revestimiento de mármol' },
  items: [
    { nombre: 'Cocinas', icono: 'cocina', linea: 'Bajo mesadas, alacenas, barras y estantes abiertos.' },
    { nombre: 'Placares y vestidores', icono: 'placar', linea: 'Frentes, interiores, cajoneras, barrales y luz.' },
    { nombre: 'Vanitorios', icono: 'vanitorio', linea: 'Muebles de baño a medida, con o sin luz.' },
    { nombre: 'Escritorios y guardado', icono: 'escritorio', linea: 'Escritorios, bibliotecas y muebles para el living.' },
    { nombre: 'El diseño del proyecto', icono: 'diseno', linea: 'Te ayudamos a pensar el mueble antes de fabricarlo.' },
  ],
};

export const frase = {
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
  creditos: 'Fotos de @sonora.diseno y @culturalsonora · Foto del músico: Nahuel Ignacio',
};
