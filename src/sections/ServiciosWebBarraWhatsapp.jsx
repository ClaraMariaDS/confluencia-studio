import Button from '../components/Button';
import { linkWhatsApp } from '../data/contacto';
import { MENSAJE_WHATSAPP } from './ServiciosWebCierre';
import iconoWhatsapp from '../assets/icono-whatsapp.svg';
import './ServiciosWebBarraWhatsapp.css';

// Barra fija abajo, solo en celular y tablet: WhatsApp siempre a mano.
// Va al final del <main>: así se detiene antes del cierre y nunca tapa el botón final.
export default function ServiciosWebBarraWhatsapp() {
  return (
    <div className="sw-barra">
      <Button href={linkWhatsApp(MENSAJE_WHATSAPP)} icon={iconoWhatsapp} variant="relleno">
        Contanos qué necesitás
      </Button>
    </div>
  );
}
