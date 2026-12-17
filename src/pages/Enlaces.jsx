import { Link } from 'react-router-dom';
import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import { EMAIL, YOUTUBE_URL, linkWhatsApp } from '../data/contacto';
import logoCirculo from '../assets/logo-circulo.svg';
import iconoWeb from '../assets/icono-web.svg';
import iconoAgenda from '../assets/icono-agenda.svg';
import iconoYoutube from '../assets/icono-youtube.svg';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './Enlaces.css';

// Página de enlaces (link en bio): sin Nav ni Footer del sitio
export default function Enlaces() {
  const anio = new Date().getFullYear();

  return (
    <main className="enlaces">
      <div className="enlaces__contenido">
        <Link to="/" className="enlaces__logo-link" aria-label="Ir al sitio de Confluencia">
          <img className="enlaces__logo" src={logoCirculo} alt="" />
        </Link>

        <Title variant="marca" as="h1">
          Confluencia
          <br />
          Studio
        </Title>

        <nav className="enlaces__lista" aria-label="Enlaces de Confluencia">
          <Button to="/" icon={iconoWeb}>
            Visitá nuestra web
          </Button>
          <Button to="/sesion-de-confluencia" icon={iconoAgenda}>
            Agendá una Con<em>Fluencia</em>
          </Button>
          <Button to="/servicios-web" icon={iconoWeb}>
            Conocé nuestros packs web
          </Button>
          <Button href={YOUTUBE_URL} icon={iconoYoutube}>
            Nuestro canal de YouTube
          </Button>
        </nav>

        <div className="enlaces__cta">
          <Paragraph variant="featured-sm" as="h2">
            Contanos de tu proyecto,
            <br />
            ¿en qué necesitás apoyo?
          </Paragraph>
          <Button href={linkWhatsApp()} icon={iconoWhatsapp}>
            Ir a WhatsApp
          </Button>
        </div>

        <footer className="enlaces__pie">
          <Paragraph variant="small">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </Paragraph>
          <Paragraph variant="small">©Confluencia Studio {anio}</Paragraph>
        </footer>
      </div>
    </main>
  );
}
