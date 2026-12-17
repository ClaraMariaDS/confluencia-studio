import Title from './Title';
import Paragraph from './Paragraph';
import Mockup from './Mockup';
import './Proyecto.css';

// Card de un trabajo del portfolio: captura de compu + celular,
// rubro, nombre, qué hicimos y las herramientas usadas.
//   capturas={{ compu: imgCompu, celular: imgCelular }}  → opcional
export default function Proyecto({ rubro, nombre, descripcion, etiquetas = [], capturas = {} }) {
  return (
    <article className="proyecto">
      <div className="proyecto__capturas">
        <Mockup
          puntos
          proporcion="16 / 10"
          src={capturas.compu}
          alt={capturas.compu ? `Sitio de ${nombre} en computadora` : ''}
          className="proyecto__compu"
        />
        <Mockup
          tipo="celular"
          proporcion="9 / 18"
          src={capturas.celular}
          alt={capturas.celular ? `Sitio de ${nombre} en celular` : ''}
          className="proyecto__celular"
        />
      </div>

      <div className="proyecto__info">
        <Paragraph variant="small">{rubro}</Paragraph>
        <Title variant="section" as="h3" className="proyecto__nombre">
          {nombre}
        </Title>
        <Paragraph>{descripcion}</Paragraph>
        {etiquetas.length > 0 && (
          <ul className="proyecto__etiquetas" aria-label="Herramientas">
            {etiquetas.map((etiqueta) => (
              <li key={etiqueta}>{etiqueta}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
