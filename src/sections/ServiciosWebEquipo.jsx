import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import fotoClara from '../assets/perfilClara.webp';
import fotoFlor from '../assets/perfilflor.jpeg';
import './ServiciosWebEquipo.css';

// Las fotos se suman importándolas arriba y pasándolas en "foto", por ejemplo:
//   import fotoClara from '../assets/foto-clara.jpg';
//   { nombre: 'Clara', rol: 'Desarrollo web', foto: fotoClara },
// Sin foto, se ve el relleno rayado.
const equipo = [
  { nombre: 'Clara', rol: 'Desarrollo web y comunicación digital', foto: fotoClara },
  { nombre: 'Florencia', rol: 'Diseño de producto y estrategia', foto: fotoFlor },
];

export default function ServiciosWebEquipo() {
  return (
    <section id="quienes-somos" className="sw-equipo">
      <div className="sw-equipo__contenido">
        <Title variant="section">
          Trabajamos en equipo, así que siempre hablás con <em>quien hace tu sitio.</em>
        </Title>

        <div className="sw-equipo__personas">
          {equipo.map((persona) => (
            <figure key={persona.nombre} className="sw-equipo__persona">
              <div className="sw-equipo__foto">
                {persona.foto && <img src={persona.foto} alt={persona.nombre} loading="lazy" />}
              </div>
              <figcaption>
                <span className="sw-equipo__nombre">{persona.nombre}</span>
                <Paragraph variant="small" as="span">
                  {persona.rol}
                </Paragraph>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
