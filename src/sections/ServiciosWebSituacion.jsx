import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import './ServiciosWebSituacion.css';

// Íconos de trazo fino, se pintan del color del texto (verde)
const iconos = {
  buscar: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5 21 21" />
      <path d="M8 10.5h5" />
    </>
  ),
  chat: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 20l1.7-4.6A7.5 7.5 0 1 1 20 11.5z" />
      <path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" />
    </>
  ),
  carrito: (
    <>
      <path d="M2.5 3.5h2.6l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6" />
      <circle cx="9.5" cy="20" r="1.3" />
      <circle cx="17.5" cy="20" r="1.3" />
    </>
  ),
};

const situaciones = [
  {
    icono: 'buscar',
    titulo: 'Te recomiendan',
    texto: 'Pero cuando te buscan, no encuentran dónde ver lo que hacés ni cómo comprarte.',
  },
  {
    icono: 'chat',
    titulo: 'Vivís en WhatsApp',
    texto:
      'Pero respondiendo las mismas consultas todos los días: precios, horarios, cómo reservar, cómo pedir.',
  },
  {
    icono: 'carrito',
    titulo: 'Instagram muestra tu trabajo',
    texto: 'Pero no ordena el camino para que alguien te elija y te escriba.',
  },
];

export default function ServiciosWebSituacion() {
  return (
    <section id="situacion" className="sw-situacion">
      <div className="sw-situacion__contenido">
        <Title variant="section">
          ¿Te pasa algo <em>de esto?</em>
        </Title>

        <div className="sw-situacion__lista">
          {situaciones.map((situacion, i) => (
            <div key={situacion.titulo} className={`sw-situacion__card sw-vidrio sw-forma-${i + 1}`}>
              <span className="sw-icono" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {iconos[situacion.icono]}
                </svg>
              </span>
              <h3 className="sw-situacion__titulo">{situacion.titulo}</h3>
              <Paragraph>{situacion.texto}</Paragraph>
            </div>
          ))}
        </div>

        <Paragraph className="sw-bajada sw-situacion__cierre">
          Cuando la información no está ordenada de forma clara y accesible no solo perdés ventas,
          perdés lo más valioso: tu tiempo.
        </Paragraph>
      </div>
    </section>
  );
}
