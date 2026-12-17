import Title from '../components/Title';
import Paragraph from '../components/Paragraph';
import './HomeConfluimos.css';

export default function HomeConfluimos() {
  return (
    <section className="home-confluimos container">
      <Title variant="section">
        Este es el espacio donde <em>confluímos</em>
      </Title>

      <div className="home-confluimos__text">
        <Paragraph variant="featured">
          Confluír es sumar nuestros talentos para avanzar con mayor{' '}
          <strong>claridad y dirección.</strong>
        </Paragraph>
        <Paragraph variant="featured">
          Trabajamos para encontrar tu potencial y te acompañamos a materializarlo.
          <br />
          Ponemos nuestro conocimiento técnico y experiencia para crear soluciones y
          sistemas que te funcionen a vos.
        </Paragraph>
      </div>
    </section>
  );
}
