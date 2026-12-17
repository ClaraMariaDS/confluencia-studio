import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Cada vez que cambia la página, vuelve al principio.
// No dibuja nada: solo vigila la dirección.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // "instant" para que salte directo, sin la animación de scroll suave
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
