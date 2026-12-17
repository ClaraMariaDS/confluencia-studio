import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Button from './Button';
import logo from '../assets/logo.png';
import './Nav.css';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/recientes', label: 'Recientes' },
  { to: '/lazos', label: 'Lazos' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Detecta si la página está scrolleada, para darle fondo al Nav
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); // revisa también al cargar, por si la página arranca scrolleada
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Con el menú abierto: bloquea el scroll de la página y cierra con Esc
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

      // En /enlaces no va el Nav (es la página de link en bio)
  const { pathname } = useLocation();
  if (pathname === '/enlaces') return null;
  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <Link to="/" className="nav__logo" aria-label="Confluencia, ir al inicio" onClick={close}>
        <img src={logo} alt="" />
      </Link>

      <button
        type="button"
        className={`nav__toggle ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-controls="nav-menu"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Fondo oscuro sobre el 10% que queda visible; al tocarlo, cierra */}
      <div className={`nav__overlay ${open ? 'is-open' : ''}`} onClick={close} aria-hidden="true" />

      <nav id="nav-menu" className={`nav__menu ${open ? 'is-open' : ''}`} aria-label="Principal">
        <ul className="nav__list">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end className="nav__link" onClick={close}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Button to="/sesion-de-confluencia" arrow onClick={close}>
          Agenda una ConFluencia
        </Button>
      </nav>
    </header>
  );
}