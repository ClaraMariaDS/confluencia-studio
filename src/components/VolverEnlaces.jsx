import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './VolverEnlaces.css';

const CLAVE = 'confluencia-desde-enlaces';

// Si la persona entró por /enlaces (desde Instagram), en el resto del sitio
// aparece un botón flotante para volver. Dura mientras la pestaña siga abierta.
function vieneDeEnlaces() {
  try {
    return sessionStorage.getItem(CLAVE) === '1';
  } catch {
    // Si el navegador bloquea el almacenamiento, el botón simplemente no aparece
    return false;
  }
}

export default function VolverEnlaces() {
  const { pathname } = useLocation();

  // Al pasar por /enlaces se guarda la marca. El botón se lee en cada render,
  // así no hace falta un estado aparte que se sincronice con un efecto.
  useEffect(() => {
    if (pathname !== '/enlaces') return;
    try {
      sessionStorage.setItem(CLAVE, '1');
    } catch {
      // Sin almacenamiento no hay marca: el botón no aparece
    }
  }, [pathname]);

  const desdeEnlaces = pathname !== '/enlaces' && vieneDeEnlaces();

  if (!desdeEnlaces || pathname === '/enlaces') return null;

  return (
    <Link to="/enlaces" className="volver-enlaces">
      <svg width="8" height="14" viewBox="0 0 10 16" aria-hidden="true">
        <path d="M8 2L2 8l6 6" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      Volver a enlaces
    </Link>
  );
}
