import './Card.css';

// Caja con borde redondeado. Cada hijo directo es un bloque,
// y entre bloque y bloque aparece una línea divisoria automáticamente.
//   <Card>                         → bloques uno debajo del otro
//   <Card horizontal>              → bloques uno al lado del otro
//   <Card as="ul">                 → una lista de bloques (cada <li> es uno)
//   <Card as={Link} to="/ruta">    → toda la card es un link
// El color del borde se puede cambiar con la variable --card-border.
export default function Card({ as = 'div', horizontal = false, className = '', children, ...props }) {
  const Tag = as;
  const classes = `card ${horizontal ? 'card--horizontal' : ''} ${className}`.trim();

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}
