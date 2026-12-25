// El catálogo de secciones y qué lleva cada página: lo que el cliente puede prender, apagar, ordenar y elegir.
// Para sumar un componente nuevo: crealo en esta carpeta, agregalo a "secciones" y después a la página donde va.
import Hero from './Hero.jsx';
import Destacado from './Destacado.jsx';
import Proceso from './Proceso.jsx';
import Plano from './Plano.jsx';
import Cultural from './Cultural.jsx';
import Noches from './Noches.jsx';
import Trabajos from './Trabajos.jsx';
import Servicios from './Servicios.jsx';
import Lineas from './Lineas.jsx';
import Aperturas from './Aperturas.jsx';
import Comparativa from './Comparativa.jsx';
import Pedido from './Pedido.jsx';
import Frase from './Frase.jsx';
import Productos from './Productos.jsx';
import Maderas from './Maderas.jsx';
import Contacto from './Contacto.jsx';
import Preguntas from './Preguntas.jsx';

export const secciones = {
  hero:        { nombre: 'Portada', componente: Hero, fija: true,
                 variantes: { cine: 'Foto con caja verde', dividido: 'Texto y foto lado a lado', 'foto-arriba': 'Foto arriba, texto abajo' } },
  destacado:   { nombre: 'Trabajo destacado', componente: Destacado },
  proceso:     { nombre: 'De la idea al resultado', componente: Proceso },
  plano:       { nombre: 'Del plano a la cocina', componente: Plano },
  cultural:    { nombre: 'Sonora Cultural', componente: Cultural },
  noches:      { nombre: 'Últimas noches, con afiches', componente: Noches },
  trabajos:    { nombre: 'Trabajos', componente: Trabajos,
                 variantes: { tipos: 'Por tipo de mueble', grilla: 'Grilla', muro: 'Muro de fotos', filtros: 'Con filtros por tipo' } },
  servicios:   { nombre: 'Servicios', componente: Servicios,
                 variantes: { 'lista-foto': 'Lista con foto', tarjetas: 'Tarjetas' } },
  lineas:      { nombre: 'Líneas de cocina (catálogo)', componente: Lineas },
  aperturas:   { nombre: 'Cuatro maneras de abrir', componente: Aperturas },
  comparativa: { nombre: 'Las ocho líneas en una tabla', componente: Comparativa },
  pedido:      { nombre: 'Presupuesto y catálogo en PDF', componente: Pedido },
  taller:      { nombre: 'Frase del taller', componente: Frase },
  productos:   { nombre: 'Objetos Sonora (próximamente)', componente: Productos,
                 variantes: { chico: 'Franja chica', grande: 'Grande' } },
  maderas:     { nombre: 'Terminaciones', componente: Maderas },
  'contacto-form': { nombre: 'Formulario a WhatsApp', componente: Contacto },
  preguntas:   { nombre: 'Preguntas frecuentes', componente: Preguntas },
};

// "si": lo que se ve, en orden. "no": lo que arranca apagado y se puede prender desde el panel.
const pagina = (si, no = []) => ({ orden: [...si, ...no], activas: si });

// Lo que se ve la primera vez (y al tocar "Volver al original").
export const configInicial = {
  paginas: {
    inicio: pagina(['hero', 'destacado', 'lineas', 'proceso', 'plano', 'cultural'],
      ['taller', 'trabajos', 'servicios', 'productos', 'maderas', 'contacto-form', 'preguntas']),
    trabajos: pagina(['trabajos', 'productos'], ['destacado', 'servicios', 'taller']),
    cocinas: pagina(['lineas', 'aperturas', 'comparativa', 'pedido'], ['maderas', 'plano']),
    cultural: pagina(['cultural', 'noches']),
    contacto: pagina(['contacto-form', 'preguntas'], ['proceso', 'taller']),
  },
  variantes: { hero: 'dividido', trabajos: 'tipos', servicios: 'lista-foto', productos: 'chico' },
};
