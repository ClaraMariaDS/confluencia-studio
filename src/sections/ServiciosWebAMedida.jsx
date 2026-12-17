import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import Criterios from '../components/Criterios';
import { linkWhatsApp } from '../data/contacto';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './ServiciosWebAMedida.css';

const bloques = [
  {
    titulo: 'Cómo trabajamos',
    items: [
      'Empezamos por entender tu negocio, tus clientes y qué querés lograr con el sitio.',
      'Definimos juntas la estructura y el mensaje antes de diseñar.',
      'Diseñamos y desarrollamos con avances, para que veas cómo crece.',
      'Te lo entregamos publicado y con lo necesario para que sea tuyo.',
    ],
  },
  {
    titulo: 'Qué puede incluir un proyecto a medida',
    items: [
      'App específica, sitio web de varias páginas o tienda online',
      'Estrategia de mensaje y copy',
      'Diseño de la experiencia (UX/UI), pensado para tu marca',
      'Desarrollo, optimización para buscadores IA y publicación',
      'Funcionalidades como turnos, blog, sitio bilingüe o área de miembros',
    ],
  },
];

export default function ServiciosWebAMedida() {
  return (
    <section id="a-medida" className="sw-a-medida">
      <div className="sw-a-medida__contenido">
        <div className="sw-a-medida__encabezado">
          <Title variant="section">
            ¿Necesitás algo <em>más a medida?</em>
          </Title>
          <Paragraph className="sw-bajada">
            Cuando tu proyecto necesita algo propio, lo diseñamos y desarrollamos desde cero para
            tu negocio. Cada propuesta se arma según lo que necesitás, con alcance, tiempos y
            precio claros desde el principio.
          </Paragraph>
        </div>

        <Criterios />

        <div className="sw-a-medida__bloques">
          {bloques.map((bloque, i) => (
            <article key={bloque.titulo} className={`sw-a-medida__bloque sw-vidrio sw-forma-${i + 1}`}>
              <h3>{bloque.titulo}</h3>
              <ul className="sw-lista">
                {bloque.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="sw-a-medida__cta">
          <Button
            href={linkWhatsApp('Hola, quiero cotizar un proyecto a medida.')}
            icon={iconoWhatsapp}
            variant="relleno"
            className="sw-boton-verde"
          >
            Cotizar mi proyecto
          </Button>
        </div>
      </div>
    </section>
  );
}
