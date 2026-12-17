import './Pregunta.css';

// Pregunta desplegable. Usa <details>, que el navegador abre y cierra solo:
// funciona con teclado y lectores de pantalla sin código extra.
export default function Pregunta({ pregunta, children, abierta = false, name }) {
  return (
    <details className="pregunta" open={abierta} name={name}>
      <summary>
        {pregunta}
        <span className="pregunta__icono" aria-hidden="true">
          <svg viewBox="0 0 14 14">
            <path d="M7 1.5v11M1.5 7h11" />
          </svg>
        </span>
      </summary>
      <p>{children}</p>
    </details>
  );
}
