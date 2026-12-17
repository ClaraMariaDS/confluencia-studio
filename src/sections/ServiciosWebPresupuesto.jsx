import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import './ServiciosWebPresupuesto.css';

// Íconos de trazo fino, se pintan del color del texto (verde)
const iconos = {
  alcance: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  contenido: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v4h4" />
      <path d="M9 12h7M9 16h5" />
    </>
  ),
  funciones: (
    <>
      <path d="M9 3v5M15 3v5" />
      <path d="M6 8h12v3a6 6 0 0 1-12 0z" />
      <path d="M12 17v4" />
    </>
  ),
};

const criterios = [
  { icono: 'alcance', texto: 'El alcance del sitio' },
  { icono: 'contenido', texto: 'Contenido que ya tenés' },
  { icono: 'funciones', texto: 'Funciones especiales', detalle: 'Tienda, reservas, integraciones' },
];

export default function ServiciosWebPresupuesto() {
  return (
    <section id="presupuesto" className="sw-presupuesto">
      <div className="sw-presupuesto__contenido">
        <Title variant="section">Armamos cada presupuesto según:</Title>

        <ul className="sw-presupuesto__lista">
          {criterios.map((criterio, i) => (
            <li key={criterio.texto} className={`sw-presupuesto__item sw-presupuesto__item--${i + 1}`}>
              <span className="sw-presupuesto__icono" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {iconos[criterio.icono]}
                </svg>
              </span>
              <span className="sw-presupuesto__texto">
                <strong>{criterio.texto}</strong>
                {criterio.detalle && <span>{criterio.detalle}</span>}
              </span>
            </li>
          ))}
        </ul>

        <Paragraph className="sw-presupuesto__cierre">
          Por eso no tenemos precios fijos: cada propuesta se arma{' '}
          <em>a medida de lo que necesitás.</em>
        </Paragraph>
      </div>
    </section>
  );
}
