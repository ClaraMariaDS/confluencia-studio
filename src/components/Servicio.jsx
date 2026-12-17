import Title from './Title';
import Paragraph from './Paragraph';
import './Servicio.css';

// Card de un servicio: nombre, para quién es y qué incluye.
//   forma: 1 a 4 → cambia las esquinas, para que cada card tenga su silueta orgánica
//   desde: precio inicial, ej. '$150.000' (opcional)
export default function Servicio({ titulo, descripcion, incluye = [], forma = 1, desde }) {
  return (
    <article className={`servicio servicio--forma-${forma}`}>
      <Title variant="section" as="h3" className="servicio__titulo">
        {titulo}
      </Title>
      <Paragraph>{descripcion}</Paragraph>
      <ul className="servicio__incluye">
        {incluye.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {desde && (
        <p className="servicio__precio">
          <span>Desde</span>
          <strong>{desde}</strong>
        </p>
      )}
    </article>
  );
}
