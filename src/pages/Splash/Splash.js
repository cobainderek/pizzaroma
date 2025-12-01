import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';
import stevepizzaImage from '../../assets/stevepizza.png';

const Splash = () => {
  const [endereco, setEndereco] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (endereco.trim()) {
      // Salvar endereço no localStorage ou contexto se necessário
      navigate('/home');
    }
  };

  return (
    <main className="splash-page">
      <section className="splash-hero">
        <div className="splash-content">
          <h1 className="splash-title">
            Peça sua pizza em casa ou<br />
            retire na loja mais próxima
          </h1>
          <p className="splash-subtitle">
            Informe seu endereço para encontrarmos a PizzaRoma<br />
            mais próxima de você
          </p>
          
          <form className="splash-form" onSubmit={handleSubmit}>
            <div className="splash-input-wrapper">
              <label htmlFor="endereco" className="splash-label">
                Em que endereço você está?
              </label>
              <input
                type="text"
                id="endereco"
                className="splash-input"
                placeholder="Digite seu endereço ou CEP"
                value={endereco}
                onChange={(e) => setEndereco(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="splash-button">
              <span>Continuar</span>
              <span className="button-icon">→</span>
            </button>
          </form>
        </div>
      </section>

      <section className="splash-novidades">
        <div className="splash-novidades-container">
          <div className="splash-novidades-ilustracao">
            <img
              src={stevepizzaImage}
              alt="Steve Pizza"
            />
          </div>
          <div className="splash-novidades-texto">
            <h2>Temos novidades saindo do forno</h2>
            <p>
              Aproveite! Peça agora nossas novidades informando seu endereço acima
              e dê um <strong>Up</strong> no seu dia com as pizzas do PizzaRoma.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Splash;

