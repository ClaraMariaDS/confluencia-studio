import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import ramaDesktop from '../assets/proceso-rama-desktop.svg';
import ramita1 from '../assets/proceso-ramita-1.svg';
import ramita2 from '../assets/proceso-ramita-2.svg';
import ramita3 from '../assets/proceso-ramita-3.svg';
import ramita4 from '../assets/proceso-ramita-4.svg';
import ramita5 from '../assets/proceso-ramita-5.svg';
import './ServiciosWebProceso.css';

// Los pasos van en orden.
// En celular cada paso lleva su propia ramita (cada una con más hojas que la anterior).
// En escritorio todos caen sobre la rama horizontal, así que si se suma un paso, hay que ubicarlo en el CSS.
const pasos = [
  { titulo: 'Charla inicial', detalle: 'Donde entendemos en profundidad qué necesitás', ramita: ramita1 },
  { titulo: 'Propuesta y plan', detalle: 'Creamos una propuesta con la opción adecuada para tu necesidad', ramita: ramita2 },
  { titulo: 'Diseño / desarrollo', detalle: 'Con todo definido empezamos a ejecutar', ramita: ramita3 },
  { titulo: 'Ajustes', detalle: 'Te mostramos el trabajo y ajustamos si es necesario', ramita: ramita4 },
  { titulo: 'Entrega + capacitación', detalle: 'Te explicamos lo que tenés que saber sobre el sitio', ramita: ramita5 },
];

export default function ServiciosWebProceso() {
  return (
    <section id="proceso" className="sw-proceso">
      <div className="sw-proceso__contenido">
        <Title variant="section">¿Cómo llevamos el proceso de trabajo?</Title>

        <div className="sw-proceso__recorrido">
          {/* Rama horizontal: solo en escritorio */}
          <img className="sw-proceso__rama" src={ramaDesktop} alt="" />

          <ol className="sw-proceso__pasos">
            {pasos.map((paso) => (
              <li key={paso.titulo}>
                {/* Ramita de cada paso: solo en celular y tablet */}
                <img className="sw-proceso__ramita" src={paso.ramita} alt="" />
                <div className="sw-proceso__paso-texto">
                  <Paragraph variant="small-bold" as="h3">
                    {paso.titulo}
                  </Paragraph>
                  <Paragraph variant="small">{paso.detalle}</Paragraph>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Title variant="featured" as="p" className="sw-proceso__cierre">
          Nos mantenemos en comunicación permanente durante todo el proyecto.
        </Title>
      </div>
    </section>
  );
}
