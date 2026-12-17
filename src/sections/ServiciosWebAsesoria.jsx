import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import { linkWhatsApp } from '../data/contacto';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './ServiciosWebAsesoria.css';

export default function ServiciosWebAsesoria() {
  return (
    <section id="asesoria" className="sw-asesoria">
      <div className="sw-asesoria__contenido">
        <div className="sw-asesoria__texto">
          <Title variant="section">
            ¿Querés confirmar <em>qué necesitás?</em>
          </Title>
          <Paragraph className="sw-bajada">
            Reservá una hora de asesoría técnica con nosotras. Ordenamos ideas, revisamos lo que
            ya tenés y te decimos qué conviene antes de invertir.
          </Paragraph>
        </div>

        <div className="sw-asesoria__accion">
          <p className="sw-asesoria__precio">
            <strong>$60.000</strong> la sesión
          </p>
          <Button
            href={linkWhatsApp('Hola, quiero agendar una asesoría técnica.')}
            icon={iconoWhatsapp}
            className="sw-boton-crema"
          >
            Agendar una asesoría
          </Button>
          <Paragraph variant="small" className="sw-asesoria__leyenda">
            Si después decidís trabajar con nosotras, el valor de la asesoría se descuenta del
            total del presupuesto.
          </Paragraph>
        </div>
      </div>
    </section>
  );
}
