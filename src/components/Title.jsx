import './Title.css';

// Etiqueta HTML por defecto de cada variante.
// Se puede cambiar con la prop "as" sin tocar el estilo.
const defaultTags = {
  hero: 'h1',
  page: 'h1',
  section: 'h2',
  featured: 'h2',
  subtitle: 'h3',
};

export default function Title({ variant = 'section', as, className = '', children }) {
  const Tag = as || defaultTags[variant] || 'h2';

  return (
    <Tag className={`title title--${variant} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
