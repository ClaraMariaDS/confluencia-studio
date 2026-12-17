import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import Oferta from '../components/Oferta';
import './ServiciosWebOpciones.css';

// Las dos ofertas con precio cerrado. Para cambiar un precio o un texto, se toca esta lista.
const ofertas = [
  {
    nombre: 'Sitio Esencial',
    bajada: 'Tu página, conectada a tus redes y lista para recibir consultas.',
    paraQuien:
      'Para marcas activas que necesitan mostrar su oferta ordenada: que las encuentren y les escriban.',
    precio: '$240.000',
    cuotas: 'en 2 pagos de $120.000',
    incluye: [
      'Sitio con el nombre de tu negocio, sobre una estructura clara y funcional diseñada por nosotras.',
      'Textos escritos para tu negocio, a partir de una guía de descubrimiento que respondés vos.',
      'Botón directo a WhatsApp con mensaje precargado.',
      'Optimización para que la IA y Google te encuentren.',
      '1 ronda de revisión y ajustes con vos.',
    ],
    nota: 'Tomamos 3 por mes, para darle a cada uno el tiempo que necesita.',
    boton: 'Reservar un lugar',
    mensaje: 'Hola, quiero reservar un lugar para el Sitio Esencial.',
  },
  {
    nombre: 'Página de venta',
    bajada: 'Un producto, una página, lista para cobrar.',
    paraQuien:
      'Para negocios que quieren vender un producto o servicio estrella online, sin armar una tienda completa.',
    precio: '$260.000',
    cuotas: 'en 2 pagos de $130.000',
    incluye: [
      'Una página de venta enfocada en un solo producto, con una estructura clara y funcional.',
      'Textos que presentan tu producto y responden las dudas antes de comprar.',
      'Botón de compra directa y envíos.',
      'Optimización para aparecer en buscadores IA.',
      '1 ronda de revisión y ajustes con vos.',
    ],
    boton: 'Quiero mi página de venta',
    mensaje: 'Hola, me interesa la Página de venta para mi negocio.',
  },
];

export default function ServiciosWebOpciones() {
  return (
    <section id="opciones" className="sw-opciones">
      <div className="sw-opciones__contenido">
        <div className="sw-opciones__encabezado">
          <Title variant="section">
            Pensando en vos, creamos <em>dos soluciones claras.</em>
          </Title>
          <Paragraph className="sw-bajada">
            Con precio cerrado, un alcance definido y tiempos cortos.
          </Paragraph>
        </div>

        <div className="sw-opciones__lista">
          {ofertas.map((oferta, i) => (
            <Oferta key={oferta.nombre} forma={i + 1} {...oferta} />
          ))}
        </div>
      </div>
    </section>
  );
}
