// Las páginas del sitio. "ruta" es la carpeta que queda en la dirección (…/Sonora/trabajos/), "menu" el nombre en la barra,
// y "titulo" y "descripcion" lo que muestran la pestaña, los buscadores y la vista previa al compartir el link.
// Lo leen el sitio y pagina-armada.js, que al compilar deja escrita cada página en su carpeta.
export const SITIO = 'https://sergiomartellotti.github.io/Sonora/';

export const paginas = {
  inicio: {
    ruta: '', menu: 'Inicio',
    titulo: 'Sonora Diseño: cocinas y placares a medida en Mercedes',
    descripcion: 'Diseño, fabricación e instalación de muebles a medida en Mercedes, Buenos Aires: cocinas, placares, escritorios y vanitorios. Presupuesto sin costo por WhatsApp.',
  },
  trabajos: {
    ruta: 'trabajos/', menu: 'Trabajos',
    titulo: 'Trabajos terminados | Sonora Diseño',
    descripcion: 'Cocinas, placares y escritorios a medida hechos por Sonora en Mercedes, Buenos Aires, con las fotos de cada trabajo.',
  },
  cocinas: {
    ruta: 'cocinas/', menu: 'Cocinas',
    titulo: 'Ocho líneas de cocina a medida | Sonora Diseño',
    descripcion: 'El catálogo de cocinas de Sonora, en melamina y laqueados: ocho líneas con sus placas Faplac y Egger, sus herrajes y cómo se abre cada una.',
  },
  cultural: {
    ruta: 'cultural/', menu: 'Cultural',
    titulo: 'Sonora Cultural: música en vivo en el taller | Sonora Diseño',
    descripcion: 'Una vez al mes, la carpintería Sonora abre de noche en Mercedes, Buenos Aires, para escuchar música en vivo, comer y compartir.',
  },
  contacto: {
    ruta: 'contacto/', menu: 'Contacto',
    titulo: 'Contacto y presupuestos | Sonora Diseño',
    descripcion: 'Pedí un presupuesto sin costo para tu cocina, placar o escritorio a medida en Mercedes, Buenos Aires. WhatsApp, teléfono, mail y preguntas frecuentes.',
  },
};

// Lo que se ve en una dirección que no existe (404.html). No está en el menú ni en los buscadores.
export const perdida = {
  titulo: 'Página no encontrada | Sonora Diseño',
  descripcion: paginas.inicio.descripcion,
};
