import './Home.css';
import bannerImage from '../../assets/banner.png';

const Home = () => {
  return (
    <main className="home">
      <section className="hero" style={{ backgroundImage: `url(${bannerImage})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>🍕 Bem-vindo ao PizzaRoma! 🍕</h2>
          <p>Sua fome, nossa missão</p>
          <button className="cta-button">
            <span>Ver Cardápio</span>
            <span className="button-icon">→</span>
          </button>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="feature-card">
            <h3>🍕 Pizzas Artesanais</h3>
            <p>Feitas com ingredientes frescos e de qualidade</p>
          </div>
          <div className="feature-card">
            <h3>⚡ Entrega Rápida</h3>
            <p>Entregamos no conforto da sua casa</p>
          </div>
          <div className="feature-card">
            <h3>💰 Preços Acessíveis</h3>
            <p>Qualidade que cabe no seu bolso</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

