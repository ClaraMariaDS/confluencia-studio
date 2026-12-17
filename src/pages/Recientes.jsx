import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Footer from '../components/Footer';
import fondoRecorrido from '../assets/fondo-recientes-mobile.svg';
import fondoRecorridoDesktop from '../assets/fondo-recientes-desktop.svg';
import hojas from '../assets/hojasCasosRecientes.svg';
import Button from '../components/Button';
import './Recientes.css';

// Cada caso se ubica junto a una de las gotas de la línea amarilla.
// Si se suma un caso, hay que sumar también su posición en Recientes.css
const casos = [
  'Descubrimos la identidad de una marca de ropa playera y organizamos su estrategia de crecimiento digital.',
  'Le enseñamos a una emprendedora +60 a usar la tecnología a su favor para comunicar y crecer su nueva marca.',
  'Creamos planes para varias profesionales que están dando el paso a ejercer su práctica privada.',
];

export default function Recientes() {
  return (
    <>
      <main className="recientes">
        <div className="container recientes__intro">
          {/* Cortes de línea fijos, como en Figma (mobile y desktop) */}
          <Title variant="page">
            Algunas
            <br />
            de las
            <br />
            cosas que
            <br />
            hicimos
            <br />
            últimamente
          </Title>
        </div>

        {/* La línea amarilla arranca a la altura de la última línea del título */}
        <section
          className="recientes__recorrido"
          style={{
            '--fondo-recorrido': `url("${fondoRecorrido}")`,
            '--fondo-recorrido-desktop': `url("${fondoRecorridoDesktop}")`,
          }}
        >
          <ul className="recientes__casos" aria-label="Casos recientes">
            {casos.map((caso) => (
              <li key={caso} className="recientes__caso">
                <Paragraph>{caso}</Paragraph>
              </li>
            ))}
          </ul>
        </section>
        <section className="recientes__agenda">
          <img className="recientes__hojas" src={hojas} alt="" />

          <div className="container recientes__charla">
            <Title variant="section">¿Te gustaría charlar con nosotras?</Title>
            <Button to="/sesion-de-confluencia">
              Agendá una Con<em>Fluencia</em>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}