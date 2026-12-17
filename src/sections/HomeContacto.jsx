import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import fondoVerde from '../assets/fondo-verde.svg';
import fondoVerdeDesktop from '../assets/fondo-verde-desktop.svg';
import { linkWhatsApp } from '../data/contacto';
import './HomeContacto.css';


export default function HomeContacto() {
  return (
    <section
      className="home-contacto"
      style={{
        '--fondo-verde': `url("${fondoVerde}")`,
        '--fondo-verde-desktop': `url("${fondoVerdeDesktop}")`,
      }}
    >
      <div className="container home-contacto__bloque">
        <Title variant="section">¿Con quién trabajamos?</Title>
        <Paragraph variant="featured">
          Disfrutamos colaborar con quienes se aventuran a crear cosas nuevas, a
          redefinirse, iniciar proyectos y navegar nuevas etapas en su recorrido.
        </Paragraph>
        <Button to="/recientes" variant="link" arrow>
          Lo más lindo que hicimos estos meses
        </Button>
      </div>

      <div className="container home-contacto__bloque home-contacto__bloque--cta">
        {/* Cortes de línea fijos, como en Figma */}
        <Title variant="featured">
          Contanos de tu
          <br />
          proyecto,
          <br />
          ¿en qué necesitás
          <br />
          apoyo?
        </Title>
        <Button href={linkWhatsApp()}>Ir a WhatsApp</Button>
      </div>
    </section>
  );
}