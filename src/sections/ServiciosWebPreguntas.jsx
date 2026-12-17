import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Pregunta from '../components/Pregunta';
import './ServiciosWebPreguntas.css';

// Para editar o sumar preguntas, alcanza con tocar esta lista
const preguntas = [
  {
    pregunta: '¿Cuánto sale un proyecto a medida?',
    respuesta:
      'Depende del alcance: qué tipo de sitio necesitás, si incluye diseño y copy, y qué funcionalidades suma. Después de una primera charla te pasamos una propuesta con alcance, tiempos y precio cerrados.',
  },
  {
    pregunta: '¿Se puede pagar en cuotas?',
    respuesta:
      'El Sitio Esencial y la Página de venta se pagan en 2 cuotas. Para los demás proyectos, lo acordamos en la propuesta según el alcance.',
  },
  {
    pregunta: '¿Qué diferencia hay entre el Sitio Esencial y una página a medida?',
    respuesta:
      'El Sitio Esencial parte de una estructura clara y funcional diseñada por nosotras, que adaptamos a tu negocio con tu contenido. Un sitio a medida se diseña desde cero para tu marca, por eso lleva más tiempo y otro presupuesto.',
  },
  {
    pregunta: '¿Por qué hay cupo para el Sitio Esencial?',
    respuesta:
      'Somos dos y trabajamos con una agenda acotada. Limitar los lugares nos permite dedicarle a cada proyecto la atención que necesita.',
  },
  {
    pregunta: '¿Puedo editar el sitio yo después?',
    respuesta:
      'Sí. Los sitios quedan preparados para que puedas actualizar textos, imágenes y productos por tu cuenta. Si querés acompañamiento para aprender a hacerlo, lo sumamos a la propuesta.',
  },
];

export default function ServiciosWebPreguntas() {
  return (
    <section id="preguntas" className="sw-preguntas">
      <div className="sw-preguntas__contenido">
        <Title variant="section">Preguntas frecuentes</Title>

        <div className="sw-preguntas__lista">
          {preguntas.map((item, i) => (
            <Pregunta
              key={item.pregunta}
              pregunta={item.pregunta}
              abierta={i === 0}
              name="preguntas-servicios-web"
            >
              {item.respuesta}
            </Pregunta>
          ))}
          <Paragraph variant="small" className="sw-preguntas__nota">
            Precios en pesos argentinos, vigentes a noviembre de 2026.
          </Paragraph>
        </div>
      </div>
    </section>
  );
}
