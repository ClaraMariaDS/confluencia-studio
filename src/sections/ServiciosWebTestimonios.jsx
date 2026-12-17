import './ServiciosWebTestimonios.css';

// Testimonios de clientes. Mientras la lista esté vacía, la sección no se muestra.
// Para sumar uno, copiá este modelo dentro de la lista:
//   { texto: 'Lo que dijo, en sus propias palabras.', nombre: 'Nombre y apellido', rubro: 'Rubro' },
const testimonios = [];

export default function ServiciosWebTestimonios() {
  if (testimonios.length === 0) return null;

  return (
    <section id="testimonios" className="sw-testimonios" aria-label="Testimonios">
      <div className="sw-testimonios__lista">
        {testimonios.map((testimonio, i) => (
          <figure key={testimonio.nombre} className={`sw-testimonio sw-testimonio--${(i % 3) + 1}`}>
            <span className="sw-testimonio__comillas" aria-hidden="true">
              “
            </span>
            <blockquote>{testimonio.texto}</blockquote>
            <figcaption>
              <strong>{testimonio.nombre}</strong>
              <span>{testimonio.rubro}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
