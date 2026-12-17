import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Button from '../components/Button';
import Servicio from '../components/Servicio';
import { linkWhatsApp } from '../data/contacto';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './ServiciosWebServicios.css';

// Para editar un servicio o sumar uno, alcanza con tocar esta lista
const servicios = [
  {
    titulo: 'Asesoría técnica',
    descripcion:
      'Para cuando no tenés claro qué necesitás o cómo se construye. Lo definimos juntos antes de invertir.',
    incluye: [
      'Diagnóstico de tu sitio actual o de tu idea',
      'Recomendación de herramientas según lo que necesitás, sin atarte a una',
      'Propuesta con prioridades, costos aproximados y próximos pasos',
    ],
    desde: '$80.000',
  },
  {
    titulo: 'Desarrollo web',
    descripcion: 'Si ya tenés el diseño y el contenido, lo convertimos en un sitio activo.',
    incluye: [
      'Sitio que se adapta a celular, tablet y computadora',
      'Estructura pensada para que te encuentren en buscadores y respuestas de IA',
      'Capacitación para que puedas editarlo por tu cuenta cuando necesites',
    ],
    desde: '$350.000',
  },
  {
    titulo: 'Desarrollo + diseño',
    descripcion: 'Cuando tenés el contenido pero falta darle forma y crearlo.',
    incluye: [
      'Diseño visual alineado con tu identidad de marca',
      'Recorrido claro para que quien entra encuentre lo que busca',
      'Todo lo que incluye Desarrollo',
    ],
    desde: '$480.000',
  },
  {
    titulo: 'Desarrollo + diseño + textos',
    descripcion: 'Trabajamos desde la idea al sitio funcionando.',
    incluye: [
      'Textos escritos con la voz de tu marca',
      'Contenidos ordenados según lo que tu público necesita saber',
      'Todo lo que incluye Desarrollo + Diseño',
    ],
    desde: '$600.000',
  },
];

// Hoja dorada de fondo (la misma forma, rotada y ubicada distinto cada vez)
function Hoja({ className }) {
  return (
    <svg className={`sw-servicios__hoja ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <path d="M100 194 C 46 190 8 150 10 100 C 12 50 52 12 104 8 C 142 6 170 16 194 6 C 186 30 196 64 192 102 C 188 154 152 196 100 194 Z" />
    </svg>
  );
}

export default function ServiciosWebServicios() {
  return (
    <section id="servicios" className="sw-servicios">
      <div className="sw-servicios__contenido">
        <Title variant="section">
          Cómo podemos trabajar <em>juntos</em>
        </Title>

        <div className="sw-servicios__lista">
          <Hoja className="sw-servicios__hoja--1" />
          <Hoja className="sw-servicios__hoja--2" />
          <Hoja className="sw-servicios__hoja--3" />

          {servicios.map((servicio, i) => (
            <Servicio key={servicio.titulo} forma={i + 1} {...servicio} />
          ))}
        </div>

        <div className="sw-servicios__cta">
          <Paragraph className="sw-servicios__nota">
            Si no estás seguro de qué elegir, escribinos y lo charlamos.
          </Paragraph>
          <Button
            href={linkWhatsApp('¡Hola! Vi la página de servicios web y quiero saber qué formato me conviene.')}
            icon={iconoWhatsapp}
          >
            Escribinos por WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
