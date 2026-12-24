// Todos los textos y fotos de la página, en un solo lugar.
// Para cambiar un texto, editalo acá: los componentes lo leen de este archivo.

// BASE: la carpeta donde se publica la web (en GitHub Pages no es la raíz del dominio).
const BASE = import.meta.env.BASE_URL;

// Cada foto son dos archivos en public/img/fotos: nombre.webp y nombre-2x.webp (para pantallas de más resolución).
// Medidas: [ancho, alto, ancho de la versión grande]. Al cambiar una foto por su original, actualizar la línea.
const MEDIDAS = {
  'cocina-salvia': [480, 640, 840],
  'cocina-salvia-detalle': [361, 640, 632],
  'cocina-barra': [480, 640, 840],
  'cocina-barra-angulo': [360, 640, 630],
  'cocina-puertas': [361, 640, 632],
  'cocina-puertas-detalle': [360, 522, 630],
  'placar-blanco': [361, 580, 632],
  'placar-barral': [361, 640, 632],
  escritorio: [361, 640, 632],
  cristian: [500, 372, 875],
  instalacion: [480, 478, 840],
  'frentes-oscuros': [560, 476, 906],
  'linea-clasica': [560, 373, 1100],
  'noche-publico': [640, 427, 1120],
  'noche-musico': [480, 640, 840],
  'noche-taller': [640, 640, 1120],
  'objetos-buzos': [758, 442, 1264],
  'objetos-kit': [632, 244, 1054],
  'objetos-regla': [757, 151, 1261],
};

// extra acepta: etiqueta (se lee en el visor), pos y posMovil (qué parte queda a la vista, 'x% y%') y credito.
function foto(nombre, alt, extra) {
  const [ancho, alto, grande] = MEDIDAS[nombre];
  const ruta = `${BASE}img/fotos/${nombre}`;
  return { src: `${ruta}.webp`, srcSet: `${ruta}.webp ${ancho}w, ${ruta}-2x.webp ${grande}w`, ancho, alto, alt, ...extra };
}

export const marca = {
  nombre: 'Sonora',
  nombreCompleto: 'Sonora Diseño',
  persona: 'Cristian Álvarez',
  lema: 'Diseño y realización de muebles a medida',
  email: 'sonoradiseno@gmail.com',
  telefono: '2324 687864',
  zona: 'Mercedes, Buenos Aires',
  // Número de WhatsApp en formato internacional, solo dígitos (figura en el catálogo y en la tarjeta).
  whatsapp: '5492324687864',
  mensajeWhatsapp: 'Hola Sonora, quiero consultar por un mueble a medida',
  accion: 'Escribir por WhatsApp',
  instagram: 'https://www.instagram.com/sonora.diseno/',
};

export function linkWhatsapp(texto = marca.mensajeWhatsapp) {
  return `https://wa.me/${marca.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const hero = {
  titulo: 'Cocinas y placares a medida en Mercedes',
  bajada: 'Diseñamos, fabricamos e instalamos muebles a medida. De la idea al resultado final, con la misma persona en cada paso.',
  nota: 'Te asesoramos en el proceso y el presupuesto no tiene costo.',
  secundario: 'Ver los trabajos',
  foto: foto('cocina-salvia', 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas en tono madera', { pos: '40% 50%', posMovil: '40% 46%' }),
  retrato: foto('cristian', 'Cristian Álvarez en el estudio, con la remera de Sonora', { pos: '78% 50%' }),
  // Las tres fotos de la variante "Fotos arriba"
  friso: [
    foto('cocina-barra', 'Cocina blanca con alacenas en tono madera y una barra de madera', { pos: '40% 45%' }),
    foto('cocina-salvia', 'Cocina con alacenas verde salvia y bajo mesadas en tono madera', { pos: '40% 45%' }),
    foto('cocina-puertas', 'Cocina compacta con mesada de madera dentro de un mueble con puertas azules', { pos: '50% 72%' }),
  ],
};

// Los trabajos. "ancha" marca las fotos que ocupan más lugar en la grilla.
// Los detalles están escritos mirando las fotos: confirmarlos con Cristian.
export const trabajos = {
  titulo: 'Trabajos terminados',
  bajada: 'Cada mueble se piensa para un espacio. Tocá una foto para verla completa.',
  // El cuadro verde que cierra la grilla
  invitacion: { titulo: '¿Tenés un espacio en mente?', texto: 'Mandanos una foto y las medidas aproximadas.' },
  items: [
    { id: 'barra', titulo: 'Cocina con barra', categoria: 'Cocinas', ancha: true,
      detalle: 'Alacenas altas en tono madera y una barra de madera',
      foto: foto('cocina-barra', 'Cocina blanca con alacenas en tono madera y una barra de madera', { pos: '40% 60%' }),
      galeria: [
        foto('cocina-barra', 'Cocina blanca con alacenas en tono madera y una barra de madera'),
        foto('cocina-barra-angulo', 'La misma cocina de frente, con mesada de granito y azulejos blancos'),
      ] },
    { id: 'puertas', titulo: 'Cocina que se cierra', categoria: 'Cocinas',
      detalle: 'Mesada de madera, anafe y bacha detrás de dos puertas',
      foto: foto('cocina-puertas', 'Cocina compacta dentro de un mueble con puertas azules, con mesada de madera, bacha gris y luz cálida', { pos: '50% 74%' }),
      galeria: [
        foto('cocina-puertas', 'Cocina compacta dentro de un mueble con puertas azules, con mesada de madera, bacha gris y luz cálida', { etiqueta: 'Con las puertas abiertas' }),
        foto('cocina-puertas-detalle', 'Mesada de madera con anafe y bacha de apoyo gris, y cajones sin tiradores', { etiqueta: 'La mesada' }),
      ] },
    { id: 'salvia', titulo: 'Cocina verde salvia', categoria: 'Cocinas',
      detalle: 'Alacenas de color y un estante abierto',
      foto: foto('cocina-salvia-detalle', 'Alacenas verde salvia sobre un estante abierto y bajo mesadas en tono madera', { pos: '50% 60%' }),
      galeria: [
        foto('cocina-salvia', 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas en tono madera'),
        foto('cocina-salvia-detalle', 'Las alacenas, el estante y la cajonera de cerca'),
      ] },
    { id: 'placar', titulo: 'Placar con cajonera', categoria: 'Placares',
      detalle: 'Barral, lugar para zapatos y seis cajones',
      foto: foto('placar-blanco', 'Placar blanco abierto, con barral, estantes para zapatos, seis cajones y un espacio para el televisor', { pos: '60% 72%' }),
      galeria: [foto('placar-blanco', 'Placar blanco abierto, con barral, estantes para zapatos, seis cajones y un espacio para el televisor')] },
    { id: 'barral', titulo: 'Placar con barral que baja', categoria: 'Placares',
      detalle: 'Puerta corrediza, estantes negros y luz LED',
      foto: foto('placar-barral', 'Cristian baja con una vara el barral de un placar en tono madera clara', { pos: '50% 30%' }),
      galeria: [foto('placar-barral', 'Cristian baja con una vara el barral de un placar en tono madera clara')] },
    { id: 'escritorio', titulo: 'Escritorio con cajonera', categoria: 'Muebles',
      detalle: 'Blanco, con cuatro cajones en tono madera',
      foto: foto('escritorio', 'Escritorio blanco con cajonera, en el taller, delante de un mueble de estantes', { pos: '50% 74%' }),
      galeria: [foto('escritorio', 'Escritorio blanco con cajonera, en el taller, delante de un mueble de estantes', { etiqueta: 'En el taller' })] },
  ],
};

// Trabajo destacado: se pasa de uno a otro con las flechas.
// Los datos describen lo que se ve en las fotos. Si Cristian quiere sumar lugar o año, agregar una línea en "datos".
export const destacado = {
  titulo: 'Trabajo destacado',
  items: [
    { proyecto: 'Cocina que se cierra',
      descripcion: 'Una cocina completa dentro de un mueble. Abierta tiene mesada, anafe, bacha y luz propia. Cerrada, solo se ven las puertas.',
      datos: [
        ['Materiales', 'Mesada de madera y frentes en tono madera clara, sin tiradores.'],
        ['Guardado', 'Tres cajones y dos puertas bajo la mesada, y un estante arriba.'],
        ['Luz', 'Tira LED debajo del estante.'],
      ],
      fotos: [
        foto('cocina-puertas', 'Cocina compacta dentro de un mueble con puertas azules, con mesada de madera, bacha gris y luz cálida', { pos: '50% 82%', etiqueta: 'Con las puertas abiertas' }),
        foto('cocina-puertas-detalle', 'Mesada de madera con anafe y bacha de apoyo gris, y cajones sin tiradores', { pos: '50% 60%', etiqueta: 'La mesada' }),
      ] },
    { proyecto: 'Cocina verde salvia',
      descripcion: 'Las alacenas van en color y los bajo mesadas en tono madera. En el medio, un estante abierto para lo que se usa todos los días.',
      datos: [
        ['Materiales', 'Frentes verde salvia arriba y en tono madera abajo.'],
        ['Guardado', 'Alacenas corridas, estante abierto y tres cajones.'],
        ['Herrajes', 'Tiradores metálicos en puertas y cajones.'],
      ],
      fotos: [
        foto('cocina-salvia', 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas en tono madera', { pos: '40% 50%' }),
        foto('cocina-salvia-detalle', 'Las alacenas, el estante y la cajonera de cerca', { pos: '50% 72%' }),
      ] },
    { proyecto: 'Placar con barral que baja',
      descripcion: 'El barral de arriba baja con una vara, así se aprovecha todo el alto sin subirse a nada. Abajo, estantes negros.',
      datos: [
        ['Materiales', 'Frente e interior en tono madera clara.'],
        ['Herrajes', 'Puerta corrediza y barral rebatible.'],
        ['Luz', 'Tira LED a lo largo del costado.'],
      ],
      // PROVISORIO: la segunda foto parece del mismo placar (mismo fondo, misma luz). Confirmarlo con Cristian.
      fotos: [
        foto('placar-barral', 'Cristian baja con una vara el barral de un placar en tono madera clara', { pos: '50% 34%' }),
        foto('instalacion', 'Cristian, de espaldas, atornilla el techo de un placar iluminado', { pos: '56% 30%', etiqueta: 'Durante la instalación' }),
      ] },
  ],
};

// Para sumar un servicio: nombre, ícono (iconos.jsx), una línea y sus fotos.
// Sin "galeria", el servicio abre WhatsApp con el texto de "mensaje".
export const servicios = {
  titulo: 'Qué hacemos',
  bajada: 'Todo se diseña y se fabrica para el lugar donde va a estar.',
  items: [
    { nombre: 'Cocinas', icono: 'cocina', linea: 'Bajo mesadas, alacenas, barras y estantes abiertos.',
      foto: foto('cocina-barra-angulo', '', { pos: '50% 60%' }),
      galeria: [
        foto('cocina-barra-angulo', 'Cocina blanca con alacenas en tono madera, mesada de granito y azulejos blancos', { etiqueta: 'Cocina con barra' }),
        foto('cocina-salvia', 'Cocina con alacenas verde salvia, estante abierto y bajo mesadas en tono madera', { etiqueta: 'Cocina verde salvia' }),
        foto('cocina-puertas', 'Cocina compacta dentro de un mueble con puertas azules', { etiqueta: 'Cocina que se cierra' }),
      ] },
    { nombre: 'Placares y vestidores', icono: 'placar', linea: 'Frentes, interiores, cajoneras, barrales y luz.',
      foto: foto('placar-barral', '', { pos: '50% 30%' }),
      galeria: [
        foto('placar-barral', 'Cristian baja con una vara el barral de un placar en tono madera clara', { etiqueta: 'Placar con barral que baja' }),
        foto('placar-blanco', 'Placar blanco abierto, con barral, estantes para zapatos y seis cajones', { etiqueta: 'Placar con cajonera' }),
        foto('instalacion', 'Cristian atornilla el techo de un placar iluminado', { etiqueta: 'Durante la instalación' }),
      ] },
    { nombre: 'Escritorios y guardado', icono: 'escritorio', linea: 'Escritorios, bibliotecas y muebles para el living.',
      foto: foto('escritorio', '', { pos: '50% 70%' }),
      galeria: [foto('escritorio', 'Escritorio blanco con cajonera, en el taller, delante de un mueble de estantes', { etiqueta: 'Escritorio con cajonera' })] },
    { nombre: 'Vanitorios', icono: 'vanitorio', linea: 'Muebles de baño, con bacha de apoyo o embutida.',
      mensaje: 'Hola Sonora, quiero consultar por un vanitorio a medida' },
    { nombre: 'El diseño del proyecto', icono: 'diseno', linea: 'Te ayudamos a pensar el mueble antes de fabricarlo.',
      foto: foto('cristian', '', { pos: '80% 50%' }),
      galeria: [
        foto('cristian', 'Cristian Álvarez en el estudio, frente a la computadora', { etiqueta: 'El diseño' }),
        foto('frentes-oscuros', 'Frentes de placa símil madera oscura con tiradores negros', { etiqueta: 'Los materiales' }),
        foto('instalacion', 'Cristian atornilla el techo de un placar iluminado', { etiqueta: 'La instalación' }),
      ] },
  ],
};

// Líneas de cocina: del catálogo "Cocinas a medida en melamina y laqueados" (Sonora, 2026).
// muestras: [nombre, tono, tipo]. Son las placas Faplac (o lacas) que nombra el catálogo. El tono se midió sobre muestras
// publicadas; Blanco Soft, Blanco Mate, Arena, Concreto y las lacas son aproximados (PROVISORIO: revisarlos con Cristian).
// tipo: madera, hilado, cemento, varillado, moldura o liso.
export const lineas = {
  titulo: 'Ocho líneas de cocina',
  bajada: 'Nuestro catálogo, en melamina y laqueados. Elegí una para ver sus materiales.',
  accion: 'Consultar por esta línea',
  nota: 'Los tonos son orientativos. En la visita te mostramos las placas reales.',
  items: [
    { corto: 'Clásica con tiradores', nombre: 'Clásica contemporánea con tiradores', perfil: 'Funcional y atemporal', apertura: 'Tirador exterior metálico',
      texto: 'Equilibrio entre calidez y practicidad: frentes lisos en tonos madera natural y neutros suaves, con herrajes a la vista de agarre cómodo y firme.',
      materiales: [['Faplac', 'Roble Americano, Lino Chiaro, Blanco Nature.'], ['Egger', 'Roble Hamilton Natural, Blanco Alpino.'], ['Herrajes', 'Tiradores metálicos negro mate o acero cepillado y bisagras de cierre suave.']],
      etiquetas: ['Alta resistencia', 'Ergonomía', 'Atemporal'],
      muestras: [['Roble Americano', '#c1a370', 'madera'], ['Lino Chiaro', '#e1dbd2', 'hilado'], ['Blanco Nature', '#f9f7f6', 'madera']],
      foto: foto('linea-clasica', 'Cocina en L con alacenas blancas, bajo mesadas en tono roble y tiradores negros', { pos: '50% 62%' }) },
    { corto: 'Nórdico / escandinavo', nombre: 'Nórdico / escandinavo', perfil: 'Luminoso y cálido', apertura: 'Tirador fino o perfil discreto',
      texto: 'Luminosidad, amplitud y serenidad. Maderas claras de veta suave con blancos puros y detalles mínimos que aprovechan la luz natural.',
      materiales: [['Faplac', 'Roble Escandinavo, Helsinki, Blanco Soft.'], ['Egger', 'Roble Gladstone Arena, Gris Cachemir.'], ['Herrajes', 'Tiradores finos o perfiles discretos con correderas telescópicas.']],
      etiquetas: ['Luminoso', 'Vetas naturales', 'Acogedor'],
      muestras: [['Roble Escandinavo', '#c9baa3', 'madera'], ['Helsinki', '#cdc4b4', 'madera'], ['Blanco Soft', '#f6f4ee', 'liso']] },
    { corto: 'Minimalista push-open', nombre: 'Minimalista push-\u2060open, sin tiradores', perfil: 'Monolítico y depurado', apertura: 'Expulsión por presión',
      texto: 'Superficies continuas, sin cortes. Las puertas se abren con un toque y quedan bloques limpios, fáciles de mantener.',
      materiales: [['Faplac', 'Seda Giorno, Blanco Mate, Grafito.'], ['Egger', 'PerfectSense Mate Blanco Alpino, Gris Topo.'], ['Herrajes', 'Sistemas push-open y cajones de extracción total oculta.']],
      etiquetas: ['Líneas puras', 'Apertura por presión', 'Moderno'],
      muestras: [['Seda Giorno', '#beb5a6', 'hilado'], ['Blanco Mate', '#f5f4f0', 'liso'], ['Grafito', '#4d4d4d', 'liso']] },
    { corto: 'Gola de aluminio', nombre: 'Contemporánea con perfil gola de aluminio', perfil: 'Moderno y ergonómico', apertura: 'Garganta continua metálica',
      texto: 'Una garganta continua de aluminio permite abrir puertas y cajones sin tocar el frente, así no quedan marcas de uso.',
      materiales: [['Faplac', 'Teka Ártico, Gris Humo, Negro Profundo.'], ['Egger', 'Roble Halifax Tabaco, Gris Antracita.'], ['Herrajes', 'Perfil gola tipo J y C en aluminio negro mate, natural o bronce.']],
      etiquetas: ['Sin manijas', 'Aluminio anodizado', 'Alta gama'],
      muestras: [['Teka Ártico', '#eae6e0', 'madera'], ['Gris Humo', '#c9c9c9', 'liso'], ['Negro Profundo', '#1b191a', 'liso']] },
    { corto: 'Gola en madera y varillado', nombre: 'Gola en madera y detalles varillados', perfil: 'Orgánico y protagonista', apertura: 'Garganta oculta en madera',
      texto: 'Calidez artesanal con estética actual: gargantas revestidas en madera y frentes varillados, ideales para islas y penínsulas.',
      materiales: [['Faplac', 'Paraíso Natural, Nocce Milano, Arena.'], ['Egger', 'Roble Kendal Natural, Nogal Pacífico.'], ['Detalles', 'Varillado vertical en madera o melamina sincronizada y luz LED cálida.']],
      etiquetas: ['Textura varillada', 'Calidez orgánica', 'Diseño de autor'],
      muestras: [['Paraíso Natural', '#cba882', 'varillado'], ['Nocce Milano', '#6b4532', 'madera'], ['Arena', '#d9cdb8', 'liso']] },
    { corto: 'Moldurada laqueada', nombre: 'Clásica moldurada y laqueada', perfil: 'Clásico elegante, estilo Shaker', apertura: 'Tirador tipo copa o barral',
      texto: 'Puertas con marco rebajado, estilo Shaker, terminadas en laca poliuretánica satinada de tacto sedoso.',
      materiales: [['Frentes', 'MDF pantografiado con laca poliuretánica (blanco, verde salvia, visón).'], ['Interiores', 'Melamina Faplac o Egger blanca o lino.'], ['Herrajes', 'Tiradores copa o barral en bronce cepillado, peltre o negro mate.']],
      etiquetas: ['Laca poliuretánica', 'Estilo Shaker', 'Sofisticado'],
      muestras: [['Laca blanca', '#f5f3ee', 'moldura'], ['Laca verde salvia', '#98a68a', 'moldura'], ['Laca visón', '#a8988a', 'moldura']] },
    { corto: 'Japandi', nombre: 'Estilo japandi', perfil: 'Sereno y equilibrado', apertura: 'Fresado oculto o push-open',
      texto: 'La calma japonesa y la calidez escandinava: maderas claras de poro profundo, tonos tierra y mucho orden visual.',
      materiales: [['Faplac', 'Carvalho Mezzo, Seda Notte, Lino Negro.'], ['Egger', 'Fresno Navarra, Cachemir, Pino Aland.'], ['Detalles', 'Tiradores fresados en la madera o apertura oculta con luz indirecta.']],
      etiquetas: ['Armonía', 'Tonos tierra', 'Texturas sincronizadas'],
      muestras: [['Carvalho Mezzo', '#846a50', 'madera'], ['Seda Notte', '#90867d', 'hilado'], ['Lino Negro', '#26262a', 'hilado']] },
    { corto: 'Industrial / urbano', nombre: 'Industrial / urbano', perfil: 'Urbano con carácter', apertura: 'Tirador de hierro negro o gola',
      texto: 'Inspiración loft: texturas tipo hormigón, maderas con nudos marcados y estructuras en hierro negro mate.',
      materiales: [['Faplac', 'Concreto Metropolitan, Roble Dakar, Negro.'], ['Egger', 'Hormigón Chicago gris claro u oscuro, Roble Halifax Natural.'], ['Detalles', 'Alacenas con marco de aluminio negro y vidrio esmerilado o repartido.']],
      etiquetas: ['Efecto hormigón', 'Vidrio y metal', 'Carácter loft'],
      muestras: [['Concreto Metropolitan', '#a5a29c', 'cemento'], ['Roble Dakar', '#524032', 'madera'], ['Negro', '#1f1d1c', 'liso']] },
  ],
};

export const frase = {
  etiqueta: 'Cómo trabajamos',
  texto: 'Trabajamos a medida para que el resultado no solo se vea bien, sino que funcione en lo cotidiano.',
};

// Los pasos salen del catálogo ("¿Cómo trabajamos en Sonora Diseño?").
export const proceso = {
  titulo: 'De la idea al resultado final',
  pasos: [
    { titulo: 'Vemos el espacio', texto: 'Vamos a tu casa u obra, en Mercedes y zona, tomamos las medidas exactas y hablamos de lo que necesitás.',
      foto: foto('placar-barral', 'Cristian revisa el interior de un placar en una casa', { pos: '50% 34%', posMovil: '50% 32%' }) },
    { titulo: 'Elegís el diseño y los materiales', texto: 'Te mostramos planos, vistas en 3D y muestras reales de placas Faplac y Egger, para definir colores y texturas.',
      foto: foto('frentes-oscuros', 'Frentes de placa símil madera oscura con tiradores negros', { pos: '60% 50%' }) },
    { titulo: 'Lo fabricamos y lo instalamos', texto: 'Cortes de precisión, cantos de ABS y herrajes de primera línea. La colocación también la hacemos nosotros.',
      foto: foto('instalacion', 'Cristian, de espaldas, atornilla el techo de un placar iluminado', { pos: '56% 20%', posMovil: '56% 14%' }) },
  ],
};

// Objetos con la marca: son imágenes del sistema gráfico nuevo, no fotos de productos a la venta.
export const productos = {
  titulo: 'Objetos Sonora',
  bajada: 'Próximamente: ropa de trabajo, mates y objetos de madera con la marca del taller.',
  accion: 'Preguntar por los objetos',
  mensaje: 'Hola Sonora, quiero preguntar por los objetos con la marca',
  items: [
    { id: 'buzos', nombre: 'Buzos, gorra y mate', foto: foto('objetos-buzos', 'Un buzo verde, un buzo arena, una gorra y un mate de madera con el logo de Sonora') },
    { id: 'kit', nombre: 'Delantal, remera, libreta, lapicera y llavero', foto: foto('objetos-kit', 'Delantal, remera, libreta, lapicera y llavero con el logo de Sonora') },
    { id: 'regla', nombre: 'Regla de madera de 30 cm', foto: foto('objetos-regla', 'Regla de madera de 30 centímetros con el logo y las hojas de Sonora') },
  ],
};

// Componente "Terminaciones" (apagado al inicio). tipo: igual que en las muestras de las líneas.
export const maderas = {
  titulo: 'Terminaciones',
  bajada: 'Algunas de las que usamos en los últimos trabajos.',
  items: [
    { nombre: 'Tono madera', uso: 'Alacenas, placares y cajones', tono: '#c1a370', tipo: 'madera' },
    { nombre: 'Blanco', uso: 'Bajo mesadas y placares', tono: '#f3f1ec' },
    { nombre: 'Verde salvia', uso: 'Frentes de cocina con color', tono: '#9eab95' },
    { nombre: 'Madera', uso: 'Barras, mesadas y estantes', tono: '#b98a58', tipo: 'madera' },
  ],
};

export const contacto = {
  titulo: 'Contanos qué querés hacer',
  bajada: 'Completá estos datos y se abre WhatsApp con el mensaje armado.',
  tipos: ['Cocina', 'Placar o vestidor', 'Escritorio o biblioteca', 'Vanitorio', 'Otro mueble'],
};

export const cultural = {
  logo: `${BASE}img/logo-cultural.png`,
  titulo: 'Una vez al mes, el taller se transforma',
  texto: 'Una carpintería que, una vez al mes, se convierte en un lugar para detenerse, escuchar y compartir.',
  ejes: ['Música', 'Comida', 'Encuentro'],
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
    foto('noche-publico', 'El taller de noche: un músico toca el teclado frente al público', { pos: '30% 50%' }),
    foto('noche-musico', 'Un músico sentado en el pasto, de noche, con la guitarra sobre las piernas', { pos: '50% 30%', credito: 'Foto: Nahuel Ignacio' }),
    foto('noche-taller', 'El taller con luces de colores y el público alrededor de un músico', { pos: '30% 60%' }),
  ],
};

// Las respuestas salen del catálogo y de los posteos de la marca.
export const preguntas = {
  titulo: 'Preguntas frecuentes',
  bajada: 'Si te queda otra duda, escribinos.',
  items: [
    { p: '¿Cómo pido un presupuesto?', r: 'Escribinos por WhatsApp con las medidas aproximadas y alguna foto del espacio, o coordinamos una visita. El presupuesto es sin costo y sin compromiso.' },
    { p: '¿Hacen el diseño o tengo que llevar el plano?', r: 'Lo diseñamos nosotros. Podés traer una foto de referencia o solo la idea, y te la mostramos en planos y vistas 3D antes de fabricar.' },
    { p: '¿Con qué materiales trabajan?', r: 'Con tableros Faplac y Egger, cantos de ABS y herrajes de primera línea. También hacemos frentes laqueados. Te llevamos muestras para que elijas colores y texturas.' },
    { p: '¿Dónde trabajan?', r: 'En Mercedes, provincia de Buenos Aires, y zona. Si estás más lejos, consultanos.' },
    { p: '¿Qué es Sonora Cultural?', r: 'Una vez al mes el taller abre de noche para escuchar música en vivo, comer y compartir. Las fechas se anuncian en el Instagram @culturalsonora.' },
  ],
};

export const cierre = {
  titulo: '¿Empezamos a diseñar tu próximo mueble?',
  bajada: 'Escribinos con las medidas aproximadas de tu espacio, o coordinemos una visita.',
  creditos: 'Fotos de @sonora.diseno y @culturalsonora. Foto del músico: Nahuel Ignacio. Sistema gráfico: Agustina Morales.',
};
