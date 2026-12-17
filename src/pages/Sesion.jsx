import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import Footer from '../components/Footer';
import { linkWhatsApp } from '../data/contacto';
import './Sesion.css';


const bloques = [
  {
    titulo: '¿Qué es una ConFluencia?',
    parrafos: [
      <>Una Confluencia es un espacio donde nos conocemos mutuamente. Donde podés contarnos del estado actual de tu proyecto o negocio. Nosotras escuchamos, analizamos y vamos haciendo preguntas hasta entender en profundidad el panorama y las dificultades principales.
      </>,
      <>Durante este encuentro te brindamos nuestra mirada estratégica al observar tu proyecto desde afuera. Además, es el punto de conexión en dónde entendemos cómo y cuánto podemos trabajar juntas.
      </>,
      <>Este momento inicial es cuando evaluamos opciones que se ajusten a tu necesidad y tiempo disponible.
      Preferimos que sea un encuentro presencial, pero si estás lejos podemos hacerlo virtual y no suele extenderse más de 1 hora.</>,
      <>Desde acá, algunas clientes pasan a un formato de trabajo intenso durante 15 días, otras a modalidades mensuales de 3 - 6 meses y otras, continúan con este tipo de encuentros únicos periódicamente, de dónde se llevan claridad y estrategia.
      </>,

      <>Si tenés alguna duda,{' '}
        <a href={linkWhatsApp('¡Hola! Quiero saber qué formato de encuentro me conviene.')} target="_blank" rel="noopener noreferrer">
          podés charlar con nosotras por WhatsApp 
        </a>
         {' '}y vemos los detalles. 
      </>,
    ],
  },
];

export default function Sesion() {
  return (
    <>
      <main className="sesion">
        <section className="container sesion__intro">
          <Title variant="page">
            Sesión de
            <br />
            Con<em>Fluencia</em>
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
          </section>
        ))}

        <div className="container sesion__cta">
          <Button href={linkWhatsApp('¡Hola! Quiero reservar una Sesión de ConFluencia.')}>
            Reservar mi lugar
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
