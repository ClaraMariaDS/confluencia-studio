import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import Footer from '../components/Footer';
import { linkWhatsApp } from '../data/contacto';
import ramaAmarilla from '../assets/hero-servicios.svg';
import ramaAmarillaDesktop from '../assets/hero-servicios-desktop.svg';
import fondoAmarillo from '../assets/background-amarillo-servicios.svg';
import fondoAmarilloDesktop from '../assets/background-amarillo-servicios-desktop.svg';
import './Servicios.css';

// Para sumar o editar servicios, alcanza con tocar esta lista.
// "fondo: true" pone la forma amarilla detrás del bloque.
const servicios = [
  {
    titulo: 'Diagnóstico de proyectos',
    parrafos: [
      'Los diagnósticos son el espacio donde nos sumamos temporalmente a tu proyecto para que puedas confirmar tus sospechas sobre qué está faltando hacer o cambiar y te ayudamos a lograrlo.',
      'También es donde te damos nuestra mirada estratégica y herramientas para que puedas resolver lo importante y dejar de correr atrás de lo urgente.',
      'Tanto si trabajás sola o si estás al frente de un equipo, parar la pelota no es algo que tenga lugar normalmente. En vez de culparte por eso, permitite recibir la ayuda de una mirada fresca y un análisis global de tu proyecto.',
      'Frente al bombardeo constante de información y recomendaciones genéricas, es esencial trazar un camino claro.',
    ],
    cta: 'Pedir mi diagnóstico',
    mensaje: '¡Hola! Quiero pedir un diagnóstico para mi proyecto.',
  },
  {
    titulo: 'Identidad y estrategia de marca',
    parrafos: [
      'Replantearte todo el proyecto cada vez que hay que crear contenido, presencia o una pieza de comunicación es tedioso y costoso, es pretender avanzar con la rueda pinchada.',
      'Descubrir la identidad de cada proyecto y alinearla con estrategias adecuadas, define el camino de una marca, porque facilita miles de decisiones que se van a tomar después.',
      'Los proyectos tienen una presencia que llega a las personas, lo queramos o no. Trabajar la identidad es tomar el control sobre qué vamos a comunicar y hacer.',
      'En Confluencia trabajamos con vos hasta descubrir la esencia del proyecto, porque sabemos que no tiene sentido intentar imponerte una receta, sólo porque está de moda.',
    ],
    cta: 'Hablemos de Identidad',
    mensaje: '¡Hola! Quiero hablar sobre la identidad de mi marca.',
    fondo: true,
  },
  {
    titulo: 'Desarrollo de productos digitales, sitios web y tiendas virtuales',
    parrafos: [
      'Si hace tiempo que sabés que necesitás una página web pero no tenés idea de qué diría, cómo se vería ni qué costos te va a traer, estamos para sacarte de ese ciclo de dudas.',
      'La realidad es que no son cosas que deberías saber o adivinar sola, especialmente si no venís del mundo de la tecnología.',
      'En Confluencia creamos productos digitales, sitios y tiendas de principio a fin, porque las webs hacen su trabajo cuando el aspecto técnico + el objetivo + la comunicación se definen con intención y se alinean con claridad.',
      'Si tenés una idea que requiere tecnología y no sabés qué necesitás para ejecutarla o por dónde empezar, estamos para asesorarte.',
    ],
        cta: 'Saber más',
    link: '/servicios-web',
  },
];

export default function Servicios() {
  return (
    <>
      <main className="servicios">
        <section className="servicios__intro">
          {/* Una rama para cada tamaño de pantalla: el CSS muestra la que corresponde */}
          <img className="servicios__rama servicios__rama--mobile" src={ramaAmarilla} alt="" />
          <img className="servicios__rama servicios__rama--desktop" src={ramaAmarillaDesktop} alt="" />
          <div className="container">
            {/* Cortes de línea fijos, como en Figma */}
            <Title variant="page">
              Servicios
              <br />
              que
              <br />
              ofrecemos
              <br />
              en nuestro
              <br />
              <em>Studio</em>
            </Title>
          </div>
        </section>

        {servicios.map((servicio) => (
          <section
            key={servicio.titulo}
            className={`servicios__bloque ${servicio.fondo ? 'servicios__bloque--fondo' : ''}`}
            style={
              servicio.fondo
                ? {
                    '--fondo-amarillo': `url("${fondoAmarillo}")`,
                    '--fondo-amarillo-desktop': `url("${fondoAmarilloDesktop}")`,
                  }
                : undefined
            }
          >
            <div className="container servicios__contenido">
              <Title variant="subtitle" as="h2">
                {servicio.titulo}
              </Title>
              <div className="servicios__parrafos">
                {servicio.parrafos.map((parrafo) => (
                  <Paragraph key={parrafo}>{parrafo}</Paragraph>
                ))}
              </div>
                            {servicio.link ? (
                <Button to={servicio.link}>{servicio.cta}</Button>
              ) : (
                <Button href={linkWhatsApp(servicio.mensaje)}>{servicio.cta}</Button>
              )}
            </div>
          </section>
        ))}
      </main>
      <Footer variant="oscuro" />
    </>
  );
}