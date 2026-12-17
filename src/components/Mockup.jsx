import './Mockup.css';

// Marco de pantalla para mostrar capturas de sitios.
//   tipo="navegador"  → ventana de compu, con barra arriba
//   tipo="celular"    → pantalla de celular
//   puntos            → la barra del navegador lleva los tres puntitos
//   proporcion        → forma de la pantalla, ej. "16 / 9", "4 / 3"
//   src               → la captura; sin src, se ve un relleno rayado
export default function Mockup({
  tipo = 'navegador',
  puntos = false,
  proporcion = '16 / 9',
  src,
  alt = '',
  className = '',
}) {
  return (
    <div className={`mockup mockup--${tipo} ${className}`.trim()}>
      {tipo === 'navegador' && (
        <div className={`mockup__barra ${puntos ? 'mockup__barra--puntos' : ''}`}>
          {puntos && (
            <>
              <span />
              <span />
              <span />
            </>
          )}
        </div>
      )}
      <div className="mockup__pantalla" style={{ aspectRatio: proporcion }}>
        {src && <img src={src} alt={alt} loading="lazy" />}
      </div>
    </div>
  );
}
