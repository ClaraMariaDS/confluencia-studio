import Paragraph from './Paragraph';
// Íconos exportados de Figma como SVG
import iconoYoutube from '../assets/icono-youtube.svg';
import iconoInstagram from '../assets/icono-instagram.svg';
import { EMAIL } from '../data/contacto';
import './Footer.css';

// PENDIENTE: links reales de las redes
const redes = [
  { nombre: 'YouTube', url: 'https://www.youtube.com/@confluenciastudio', icono: iconoYoutube },
  { nombre: 'Instagram', url: 'https://www.instagram.com/confluencia.studio/', icono: iconoInstagram },
];

// variant: 'claro' (amarillo, por defecto) u 'oscuro'.
// Cada página elige el suyo: <Footer /> o <Footer variant="oscuro" />
export default function Footer({ variant = 'claro' }) {
  const anio = new Date().getFullYear();

  return (
    <footer className={`footer footer--${variant}`}>
      <div className="container footer__contenido">
        <ul className="footer__redes">
          {redes.map((red) => (
            <li key={red.nombre}>
              <a
                href={red.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${red.nombre} de Confluencia (se abre en otra pestaña)`}
              >
                {/* El SVG se usa como molde: toma el color del texto de cada variante */}
                <span
                  className="footer__icono"
                  style={{
                    WebkitMaskImage: `url("${red.icono}")`,
                    maskImage: `url("${red.icono}")`,
                  }}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="footer__datos">
          <Paragraph variant="small">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </Paragraph>
          <Paragraph variant="small">©Confluencia Studio {anio}</Paragraph>
        </div>

        <Paragraph variant="small" as="address" className="footer__ubicacion">
          Estamos en la Ciudad de La Plata, a veces.
        </Paragraph>
      </div>
    </footer>
  );
}