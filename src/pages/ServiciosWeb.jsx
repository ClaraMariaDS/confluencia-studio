import logo from '../assets/logo.png';
import Footer from '../components/Footer';
import ServiciosWebHero from '../sections/ServiciosWebHero';
import ServiciosWebSituacion from '../sections/ServiciosWebSituacion';
import ServiciosWebOpciones from '../sections/ServiciosWebOpciones';
import ServiciosWebAsesoria from '../sections/ServiciosWebAsesoria';
import ServiciosWebProceso from '../sections/ServiciosWebProceso';
import ServiciosWebAMedida from '../sections/ServiciosWebAMedida';
import ServiciosWebTrabajos from '../sections/ServiciosWebTrabajos';
import ServiciosWebEquipo from '../sections/ServiciosWebEquipo';
import ServiciosWebPreguntas from '../sections/ServiciosWebPreguntas';
import ServiciosWebBarraWhatsapp from '../sections/ServiciosWebBarraWhatsapp';
import ServiciosWebCierre from '../sections/ServiciosWebCierre';
import './ServiciosWeb.css';

// Página de servicios web (packs web): ofertas con precio cerrado, asesoría y proyectos a medida.
// Tiene el Nav del sitio; no aparece en el menú, se llega desde Servicios y Enlaces.
export default function ServiciosWeb() {
  return (
    <div className="servicios-web">
      {/* Reserva el lugar del Nav (que es fijo), para que el hero no quede debajo */}
      <div className="sw-encabezado" aria-hidden="true">
        <img src={logo} alt="" />
      </div>

      <main>
        <ServiciosWebHero />
        <ServiciosWebSituacion />
        <ServiciosWebOpciones />
        <ServiciosWebAsesoria />
        <ServiciosWebProceso />
        <ServiciosWebAMedida />
        <ServiciosWebTrabajos />
        <ServiciosWebEquipo />
        <ServiciosWebPreguntas />
        {/* Último elemento del main: se frena acá y no tapa el cierre */}
        <ServiciosWebBarraWhatsapp />
      </main>

      <ServiciosWebCierre />
      <Footer variant="oscuro" />
    </div>
  );
}