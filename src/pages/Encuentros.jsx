import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import Footer from '../components/Footer';
import { linkWhatsApp } from '../data/contacto';
import './Encuentros.css';


const bloques = [
  {
    titulo: 'Uno de los pilares para ConFluencia',
    parrafos: [
      <>Iniciamos el Studio teniendo en claro que, además de brindar nuestros servicios de diseño y desarrollo desde el lado técnico y tecnológico, íbamos a enfocarnos en asesorar proyectos, marcas y servicios locales transmitiendo nuestra visión, experiencia y aprendizaje. 
      </>,
      <>Sabemos que cuando a las emprendedoras locales les va bien y crecen, lo primero que hacen es contribuir a su comunidad. Y eso queremos impulsar. 
      </>,
      <>Una Sesión Con-fluencia es nuestro primer punto de contacto individual con vos. Además, tenemos dos opciones para quienes les interesa <strong><em>trabajar con nosotras + construir lazos:</em></strong> 
      </>,
    ],
  },
  {
    titulo: 'Clínica de proyectos',
    parrafos: [
      <>Un espacio semanal que cuenta con un cupo máximo de 4 personas por encuentro.
      </>,
      <>Acá te escuchamos y asesoramos en un espacio de trabajo y de intercambio, donde cada quién se lleva avances valiosos, tanto de lo que transmitimos nosotras, como de compartir con otros proyectos. 
      </>,
      <>Lo creamos porque sabemos que es mucho más fácil avanzar cuando te rodeas de personas que tienen objetivos similares y hablan el mismo idioma. 
      </>,
       <>Por lo que sale una entrada al cine, nos sentamos a la mesa con un café o un mate y nos ponemos manos a la obra.
      </>,
       <><strong>Clínica de Proyectos</strong><br />
        <strong>Formato:</strong> Grupos presenciales de cupo reducido (4 personas máx.).<br />
        <strong>Horarios:</strong> Tenemos diferentes opciones de mañana y de tarde.<br />
        <strong>Duración:</strong> 1-2 horas una vez x semana.<br />
        <strong>Participación:</strong> Flexible, venís cuando necesitas y te quedás el tiempo que quieras.<br />
        <strong>Abono:</strong> Individual. Reservás cupo por adelantado para el día que querés venir. <br />
      </>,
    ],
     cta: {
    texto: 'Quiero saber más',
    mensaje: '¡Hola! Quiero saber más sobre la Clínica de proyectos',
  },
  },
  {
    titulo: 'Fluír Encuentro',
    parrafos: [
      <>Jornadas únicas dónde nos encontramos presencialmente bajo una premisa o un tema central cada mes.
      </>,
      <>Acá nos enfocamos en compartirles información valiosa mediante una presentación o una clase. Además, abrimos espacios para preguntas y dialogar entre todas. 
      </>,
      <>Es un espacio relajado, para aprender y compartir.
      </>,
       <><strong>Fluír Encuentro</strong><br />
        <strong>Formato:</strong> Encuentro presencial abierto.<br />
        <strong>Horarios:</strong>  Una fecha por mes.<br />
        <strong>Duración:</strong> 1-2 horas.<br />
        <strong>Participación:</strong>  Casual. Pueden sumarse quienes ya interactuan con el Studio y quienes no.<br />
        <strong>Abono:</strong> Individual. Con reserva de cupo. <br />
      </>,
    ],
     cta: {
    texto: 'Quiero saber más',
    mensaje: '¡Hola! Quiero saber más sobre Fluir encuentro',
  },
  },
];

export default function Sesion() {
  return (
    <>
      <main className="sesion">
        <section className="container sesion__intro">
          <Title variant="page">
            Crear y <br />reforzar
           <em> Lazos <br /> Comunitarios</em>
          </Title>
        </section>

        {bloques.map((bloque) => (
          <section key={bloque.titulo} className="container sesion__bloque">
            <Title variant="subtitle" as="h2">
              {bloque.titulo}
            </Title>
            <div className="sesion__parrafos">
              {bloque.parrafos.map((parrafo, i) => (
                <Paragraph key={i}>{parrafo}</Paragraph>
              ))}
            </div>

            {/* Botón opcional: solo aparece si el bloque tiene "cta" */}
            {bloque.cta && (
              <div className="sesion__bloque-cta">
                <Button href={linkWhatsApp(bloque.cta.mensaje)}>{bloque.cta.texto}</Button>
              </div>
            )}
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
