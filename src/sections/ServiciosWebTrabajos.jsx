import Title from '../components/Title';
import Proyecto from '../components/Proyecto';
import capturaSinVueltasCompu from '../assets/captura-sinvueltas-compu.webp';
import capturaSinVueltasCelular from '../assets/captura-sinvueltas-celular.jpg';
import capturaANCompu from '../assets/captura-an-compu.webp';
import capturaANCelular from '../assets/captura-an-celular.jpg';
import capturaIfexCompu from '../assets/captura-ifex-compu.webp';
import capturaIfexCelular from '../assets/captura-ifex-celular.jpg';
import capturaChocaCompu from '../assets/captura-choca-compu.webp';
import capturaChocaCelular from '../assets/captura-choca-mobile.webp';
import './ServiciosWebTrabajos.css';

// Para sumar o editar trabajos, alcanza con tocar esta lista.
// Las capturas se suman importándolas arriba y pasándolas en "capturas":
//   capturas: { compu: capturaChocaCompu, celular: capturaChocaCelular }
const proyectos = [
  {
    rubro: 'E-commerce',
    nombre: 'Choca PetShop',
    descripcion:
      'Sitio de e-commerce para venta de artículos para mascotas. Hicimos desarrollo, diseño y textos.',
    etiquetas: ['WordPress', 'WooCommerce'],
    capturas: { compu: capturaChocaCompu, celular: capturaChocaCelular },
  },
{
    rubro: 'Sitio corporativo multilingüe',
    nombre: 'IFEX Trading',
    descripcion:
      'Sitio corporativo en varios idiomas para una empresa de logística internacional. Hicimos desarrollo e implementación.',
    etiquetas: ['WordPress', 'Elementor'],
capturas: { compu: capturaIfexCompu, celular: capturaIfexCelular },
  }, 
  {
    rubro: 'Sitio con catálogo de propiedades',
    nombre: 'AN Inmuebles',
    descripcion:
      'Sitio para una inmobiliaria, con todas sus propiedades a la vista. Hicimos desarrollo e integración con la página principal existente.',
    etiquetas: ['WordPress', 'Elementor'],
capturas: { compu: capturaANCompu, celular: capturaANCelular },
  }, 
  {
    rubro: 'Sitio institucional proveedora de servicios',
    nombre: 'Sin Vueltas',
    descripcion:
      'Sitio institucional para una consultora de comunicación. Hicimos desarrollo y arquitectura de la información.',
    etiquetas: ['WordPress', 'Elementor'],
capturas: { compu: capturaSinVueltasCompu, celular: capturaSinVueltasCelular },
  },
];

export default function ServiciosWebTrabajos() {
  return (
    <section id="trabajos" className="sw-trabajos">
      <div className="sw-trabajos__contenido">
        <Title variant="section">
          Sitios que ya trabajan <em>para su marca.</em>
        </Title>

        <div className="sw-trabajos__lista">
          {proyectos.map((proyecto) => (
            <Proyecto key={proyecto.nombre} {...proyecto} />
          ))}
        </div>
      </div>
    </section>
  );
}
