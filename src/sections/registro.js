// El catálogo de secciones: lo que el cliente puede prender, apagar, ordenar y elegir.
// Para sumar un componente nuevo: crealo en esta carpeta y agregalo a esta lista.
import Hero from './Hero.jsx';
import Trabajos from './Trabajos.jsx';
import Servicios from './Servicios.jsx';
import Frase from './Frase.jsx';
import Proceso from './Proceso.jsx';
import Maderas from './Maderas.jsx';
import Contacto from './Contacto.jsx';
import Preguntas from './Preguntas.jsx';
import Cultural from './Cultural.jsx';
import Destacado from './Destacado.jsx';
import Lineas from './Lineas.jsx';
import Productos from './Productos.jsx';

export const secciones = {
  hero:      { nombre: 'Portada', componente: Hero, fija: true,
               variantes: { cine: 'Foto con caja oscura', dividido: 'Texto y foto lado a lado', 'foto-arriba': 'Foto arriba, texto abajo' } },
  trabajos:  { nombre: 'Trabajos', menu: 'Trabajos', componente: Trabajos,
               variantes: { grilla: 'Grilla de seis', muro: 'Muro de fotos', filtros: 'Con filtros por tipo' } },
  destacado: { nombre: 'Trabajo destacado (nuevo)', menu: 'Destacado', componente: Destacado },
  lineas:    { nombre: 'Líneas de cocina (catálogo)', menu: 'Cocinas', componente: Lineas },
  servicios: { nombre: 'Servicios', menu: 'Servicios', componente: Servicios,
               variantes: { 'lista-foto': 'Lista con foto', tarjetas: 'Tarjetas numeradas' } },
  taller:    { nombre: 'Frase del taller', componente: Frase },
  proceso:   { nombre: 'Proceso', menu: 'Proceso', componente: Proceso },
  productos: { nombre: 'Objetos Sonora (próximamente)', menu: 'Objetos', componente: Productos },
  cultural:  { nombre: 'Sonora Cultural', menu: 'Cultural', componente: Cultural },
  maderas:   { nombre: 'Terminaciones (nuevo)', menu: 'Terminaciones', componente: Maderas },
  'contacto-form': { nombre: 'Formulario a WhatsApp (nuevo)', menu: 'Contacto', componente: Contacto },
  preguntas: { nombre: 'Preguntas frecuentes', menu: 'Preguntas', componente: Preguntas },
};

// Lo que se ve la primera vez (y al tocar "Volver al original").
export const configInicial = {
  orden: ['hero', 'trabajos', 'destacado', 'servicios', 'lineas', 'taller', 'proceso', 'productos', 'cultural', 'maderas', 'contacto-form', 'preguntas'],
  activas: { hero: true, trabajos: true, destacado: true, lineas: true, productos: true, servicios: true, taller: true, proceso: true, cultural: true, maderas: false, 'contacto-form': false, preguntas: true },
  variantes: { hero: 'dividido', trabajos: 'grilla', servicios: 'lista-foto' },
};
