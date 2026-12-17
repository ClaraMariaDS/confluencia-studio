// Datos de contacto compartidos por todo el sitio

export const WHATSAPP_NUMERO = '5492215424502';

export const EMAIL = 'confluencia.studio@gmail.com';

export const YOUTUBE_URL = 'https://www.youtube.com/@ConfluenciaStudio';

// Arma el link de WhatsApp. 
export function linkWhatsApp(mensaje) {
  const base = `https://wa.me/${WHATSAPP_NUMERO}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}
