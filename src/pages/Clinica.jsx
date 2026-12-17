import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Card from '../components/Card';
import Button from '../components/Button';
import Footer from '../components/Footer';
import { eventos } from '../data/agenda';
import { linkWhatsApp } from '../data/contacto';
import './Clinica.css';

// La próxima fecha sale de la agenda compartida (src/data/agenda.js)
const proximaJornada = eventos.find((evento) => evento.jornada);

const bloques = [
  {
    titulo: '¿Por qué hacemos la jornada?',
    parrafos: [
      <>
        Queremos encontrarnos en persona con quienes están creando proyectos y negocios en
        nuestra ciudad de La Plata.
      </>,
      <>
        Sabemos que uno de los aspectos más complicados de iniciar algo es lo solitario que
        puede volverse el día a día. Es un camino tan particular que muchas veces tu círculo no
        entiende demasiado lo que estás pasando, aunque intente empatizar y ayudar, sentís que
        hablás en otro idioma.
      </>,
    ],
  },
  {
    titulo: '¿En qué consiste la Jornada?',
    parrafos: [
      <>Vamos a estar realizando un diagnóstico inicial a tu proyecto y tu situación.</>,
      <>
        La idea es generar un espacio donde conocernos mutuamente y que vos puedas ver cómo
        pensamos y organizamos un plan de acción concreto y ejecutable para tu negocio.
      </>,
      <>
        Vamos a agendar encuentros de 30 min. para cada proyecto a lo largo de un día puntual,
        pero la sesión con vos es individual.
      </>,
    ],
  },
];

export default function Clinica() {
  return (
    <>
      <main className="clinica">
        <section className="container clinica__intro">
          {/* Cortes de línea fijos, como en Figma */}
          <Title variant="page">
            Jornada
            <br />
            de <em>Clínica</em> de
            <br />
            Proyectos y
            <br />
            Marcas
          </Title>

          {proximaJornada && (
            <Card horizontal className="clinica__fecha">
              <div className="clinica__fecha-etiqueta">
                <Paragraph variant="label-sm">Próxima fecha</Paragraph>
              </div>
              <div className="clinica__fecha-dia">
                <Paragraph variant="label" as="time" dateTime={proximaJornada.fecha}>
                  {proximaJornada.diaSemana}
                  <br />
                  {proximaJornada.diaMes}
                </Paragraph>
              </div>
            </Card>
          )}
        </section>

        {bloques.map((bloque) => (
          <section key={bloque.titulo} className="container clinica__bloque">
            <Title variant="subtitle" as="h2">
              {bloque.titulo}
            </Title>
            <div className="clinica__parrafos">
              {bloque.parrafos.map((parrafo, i) => (
                <Paragraph key={i}>{parrafo}</Paragraph>
              ))}
            </div>
          </section>
        ))}

        <div className="container clinica__cta">
          <Button href={linkWhatsApp('¡Hola! Quiero reservar mi lugar en la Jornada de Clínica de Proyectos.')}>
            Reservar mi lugar
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}