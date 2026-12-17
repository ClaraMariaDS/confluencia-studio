import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import hojasIzquierda from '../assets/hojas-izquierda.svg';
import hojasDerecha from '../assets/hojas-derecha.svg';
import './HomeServicios.css';

// Para sumar o editar servicios, alcanza con tocar esta lista
const servicios = [
  {
    titulo: 'Creamos,',
    detalle:
      'Identidad & Estrategia de marcas, Desarrollo de Sitios Web, Diseño de experiencias y servicios, Storytelling, Narrativa & Posicionamiento.',
  },
  {
    titulo: 'Guiamos,',
    detalle:
      'Análisis Operativos, Procesos de Transición Profesional, Alineación de Marcas Personales, Actualizaciones de Servicios.',
  },
];

export default function HomeServicios() {
  return (
    <section className="home-servicios">
      {/* Decoración: alt vacío para que los lectores de pantalla la ignoren */}
      <img className="home-servicios__hojas home-servicios__hojas--izq" src={hojasIzquierda} alt="" />
      <img className="home-servicios__hojas home-servicios__hojas--der" src={hojasDerecha} alt="" />

      <div className="container">
        <Title variant="section">Servicios que brindamos</Title>

        <div className="home-servicios__lista">
          {servicios.map((servicio) => (
            <div key={servicio.titulo} className="home-servicios__item">
              <Title variant="subtitle">{servicio.titulo}</Title>
              <Paragraph>{servicio.detalle}</Paragraph>
            </div>
          ))}
        </div>

        <Button to="/servicios" variant="link" arrow className="home-servicios__mas">
          Saber más
        </Button>
      </div>
    </section>
  );
}