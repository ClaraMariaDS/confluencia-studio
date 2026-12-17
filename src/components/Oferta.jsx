import Button from './Button';
import { linkWhatsApp } from '../data/contacto';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './Oferta.css';

// Card de una oferta con precio cerrado.
// En escritorio las cards comparten filas (subgrid): nombre, bajada, precio, etc.
// quedan a la misma altura en las dos, aunque los textos midan distinto.
//   forma: 1 a 3 → cambia las esquinas (siluetas orgánicas de la página)
//   nota: texto opcional antes del botón, ej. el cupo
export default function Oferta({
  nombre,
  bajada,
  paraQuien,
  precio,
  cuotas,
  incluye = [],
  nota,
  boton,
  mensaje,
  forma = 1,
}) {
  return (
    <article className={`oferta sw-vidrio sw-forma-${forma}`}>
      <h3 className="oferta__nombre">{nombre}</h3>
      <p className="oferta__bajada">{bajada}</p>
      <p className="oferta__para-quien">{paraQuien}</p>

      <div className="oferta__precio">
        <strong>{precio}</strong>
        {cuotas && <span>{cuotas}</span>}
      </div>

      <p className="oferta__incluye-titulo">Qué incluye</p>
      <ul className="sw-lista">
        {incluye.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* Pie: nota opcional + botón, siempre al final de la card */}
      <div className="oferta__pie">
        {nota && <p className="oferta__nota">{nota}</p>}
        <Button href={linkWhatsApp(mensaje)} icon={iconoWhatsapp} variant="relleno" className="sw-boton-verde">
          {boton}
        </Button>
      </div>
    </article>
  );
}
