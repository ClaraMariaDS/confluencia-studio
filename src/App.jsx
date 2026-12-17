import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Nav from './components/Nav';
import Home from './pages/Home';
import Servicios from './pages/Servicios';
import Recientes from './pages/Recientes';
import Clinica from './pages/Clinica';
import Enlaces from './pages/Enlaces';
import Sesion from './pages/Sesion';
import VolverEnlaces from './components/VolverEnlaces';
import Encuentros from './pages/Encuentros'
import ServiciosWeb from './pages/ServiciosWeb';

// Envuelve las páginas: al cambiar de dirección, el contenedor se vuelve
// a crear y la animación de entrada se repite
function PaginasAnimadas() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/recientes" element={<Recientes />} />
        <Route path="/clinica-de-proyectos" element={<Clinica />} />
        <Route path="/enlaces" element={<Enlaces />} />
        <Route path="/sesion-de-confluencia" element={<Sesion />} />
        <Route path="/lazos" element={<Encuentros />} />
        <Route path="/servicios-web" element={<ServiciosWeb />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Nav />
      <VolverEnlaces />
      <PaginasAnimadas />
    </BrowserRouter>
  );
}
