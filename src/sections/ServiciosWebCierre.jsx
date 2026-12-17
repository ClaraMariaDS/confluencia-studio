import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import { linkWhatsApp } from '../data/contacto';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './ServiciosWebCierre.css';

// Mensaje de WhatsApp general de la página: lo usan el hero, la barra fija y el cierre
export const MENSAJE_WHATSAPP = 'Hola, vi sus servicios web y quiero contarles qué necesito.';

export default function ServiciosWebCierre() {
  return (
    <section id="cierre" className="sw-cierre">
      <div className="sw-cierre__contenido">
        <Title variant="page" as="h2">
          ¿Lo <em>charlamos?</em>
        </Title>
        <Paragraph className="sw-bajada">
          Contanos en qué está tu negocio y te recomendamos la opción que mejor le queda.
        </Paragraph>
        <Button href={linkWhatsApp(MENSAJE_WHATSAPP)} icon={iconoWhatsapp} variant="relleno">
          Contanos qué necesitás
        </Button>
      </div>
    </section>
  );
}
