import Hero from '../components/Hero';
import Title from '../components/Title';
import Footer from '../components/Footer';
import HomeConfluimos from '../sections/HomeConfluimos';
import HomeServicios from '../sections/HomeServicios';
import HomeContacto from '../sections/HomeContacto';
import heroVideo from '../assets/hero.mp4';
import heroPoster from '../assets/hero-poster.webp';

export default function Home() {
  return (
    <>
      <main>
        <Hero video={heroVideo} poster={heroPoster}>
          {/* Cortes de línea fijos, como en Figma */}
          <Title variant="hero">
            Te
            <br />
            abrimos
            <br />
            las puertas
            <br />
            de nuestro
            <br />
            <em>Studio</em>
          </Title>
        </Hero>
        <HomeConfluimos />
        <HomeServicios />
        <HomeContacto />
      </main>
      <Footer />
    </>
  );
}