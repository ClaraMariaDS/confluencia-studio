import { useEffect, useRef } from 'react';
import './Hero.css';

// Sección de apertura con video de fondo en loop.
// El contenido (título, etc.) se pasa como children desde la página.
export default function Hero({ video, poster, children }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    // Necesario para que los celulares (sobre todo iPhone) permitan el autoplay
    el.muted = true;

    // Si la persona pidió menos movimiento en su sistema, el video queda quieto
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  }, []);

  return (
    <section className="hero">
      <video
        ref={videoRef}
        className="hero__video"
        src={video}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="hero__content container">{children}</div>
    </section>
  );
}
