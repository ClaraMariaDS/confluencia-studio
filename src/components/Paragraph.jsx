import './Paragraph.css';

// "...props" pasa cualquier otro dato a la etiqueta final.
// Ej: <Paragraph as={Link} to="/clinica-de-proyectos"> o <Paragraph as="time" dateTime="2026-10-17">
export default function Paragraph({ variant = 'body', as = 'p', className = '', children, ...props }) {
  const Tag = as;

  return (
    <Tag className={`paragraph paragraph--${variant} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
