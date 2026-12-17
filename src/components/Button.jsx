import { Link } from 'react-router-dom';
import './Button.css';

// Botón de llamado a la acción. 
//   arrow                        → texto a la izquierda y flecha a la derecha
//   variant="link"               → sin borde: texto subrayado (se combina con arrow)

export default function Button({ to, href, arrow = false, icon, variant, className = '', children, ...props }) {
  const classes = [
    'button',
    arrow && 'button--arrow',
    variant && `button--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span
          className="button__icono"
          style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }}
          aria-hidden="true"
        />
      )}
      {arrow && (
        <svg className="button__arrow" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
          <path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} {...props}>
      {content}
    </Link>
  );
}