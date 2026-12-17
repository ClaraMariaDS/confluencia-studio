import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import { linkWhatsApp } from '../data/contacto';
import { MENSAJE_WHATSAPP } from './ServiciosWebCierre';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './ServiciosWebHero.css';

export default function ServiciosWebHero() {
  return (
    <section className="sw-hero">
      {/* Forma dorada de fondo */}
      <div className="sw-hero__forma" aria-hidden="true" />

      <div className="sw-hero__texto">
        <Title variant="page">
          Creamos tu <br className="sw-hero__corte" />
          sitio online para que te <em>represente a vos y a tu negocio.</em>
        </Title>
        <Paragraph className="sw-bajada">
          Una página que vende, porque el mensaje, diseño y desarrollo son pensados juntos.
        </Paragraph>

        <div className="sw-hero__botones">
          <Button
            href={linkWhatsApp(MENSAJE_WHATSAPP)}
            icon={iconoWhatsapp}
            variant="relleno"
            className="sw-boton-verde"
          >
            Contanos qué necesitás
          </Button>
          {/* Link interno a la sección de opciones (ancla en la misma página) */}
          <a href="#opciones" className="button sw-boton-borde">
            Ver opciones
          </a>
        </div>
      </div>
    </section>
  );
}
