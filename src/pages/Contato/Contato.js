import { useState } from 'react';
import './Contato.css';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: '',
  });
  const [enviado, setEnviado] = useState(false);
  const [pizzaAnimada, setPizzaAnimada] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setPizzaAnimada(true);
    
    // Reset após 3 segundos
    setTimeout(() => {
      setEnviado(false);
      setPizzaAnimada(false);
      setFormData({ nome: '', email: '', mensagem: '' });
    }, 3000);
  };

  const frasesEngracadas = [
    '🍕 Nossa equipe está comendo pizza... mas vamos responder!',
    '🍕 Seu pedido foi enviado! (ops, mensagem)',
    '🍕 Nossos desenvolvedores estão digitando... com as mãos cheias de pizza!',
    '🍕 Mensagem recebida! Agora vamos comer uma pizza para pensar na resposta!',
  ];

  const fraseAleatoria = frasesEngracadas[Math.floor(Math.random() * frasesEngracadas.length)];

  return (
    <main className="contato-page">
      <div className="contato-container">
        <div className="contato-header">
          <h1 className="contato-title">🍕 Fale com a PizzaRoma! 🍕</h1>
          <p className="contato-subtitle">
            Tem uma sugestão, crítica ou só quer bater um papo sobre pizza? 
            Manda aí! (Mas não espere resposta rápida, estamos comendo pizza 🍕)
          </p>
        </div>

        <div className="contato-content">
          <div className="contato-form-container">
            {!enviado ? (
              <form className="contato-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nome">Seu nome (ou apelido, tanto faz)</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="Ex: João, Maria, ou só 'Amante de Pizza'"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Seu email (prometemos não spammar)</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mensagem">Sua mensagem (pode ser sobre pizza, código, ou qualquer coisa)</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    placeholder="Fala aí! Pode ser sugestão, crítica, elogio, receita de pizza caseira..."
                    rows={6}
                    required
                  />
                </div>

                <button type="submit" className="contato-button">
                  <span>Enviar Mensagem</span>
                  <span className="button-emoji">📨</span>
                </button>
              </form>
            ) : (
              <div className={`contato-sucesso ${pizzaAnimada ? 'animado' : ''}`}>
                <div className="pizza-voando">🍕</div>
                <h2>Mensagem Enviada!</h2>
                <p>{fraseAleatoria}</p>
                <p className="contato-aviso">
                  (P.S.: Isso é só um protótipo, então sua mensagem não foi enviada de verdade. 
                  Mas se quiser falar com a gente de verdade, usa o WhatsApp ou Instagram! 😉)
                </p>
              </div>
            )}
          </div>

          <div className="contato-info">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>WhatsApp</h3>
              <p>Fala com a gente direto!</p>
              <a 
                href="https://wa.me/5527999354366" 
                target="_blank" 
                rel="noopener noreferrer"
                className="info-link"
              >
                Abrir WhatsApp
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">📸</div>
              <h3>Instagram</h3>
              <p>Siga a gente lá!</p>
              <a 
                href="https://instagram.com/cobain.derek" 
                target="_blank" 
                rel="noopener noreferrer"
                className="info-link"
              >
                Ver Instagram
              </a>
            </div>

            <div className="info-card">
              <div className="info-icon">🍕</div>
              <h3>Curiosidade</h3>
              <p>
                Este formulário é só para brincar! 
                Na vida real, você pode usar os links acima para falar com a gente de verdade.
              </p>
            </div>
          </div>
        </div>

        <div className="contato-diversao">
          <h3>🎮 Zona de Diversão</h3>
          <div className="diversao-buttons">
            <button 
              className="diversao-btn"
              onClick={() => alert('🍕 Você clicou! Parabéns! Agora vai comer uma pizza!')}
            >
              Clica aqui! (não é vírus, prometo)
            </button>
            <button 
              className="diversao-btn"
              onClick={() => {
                const emojis = ['🍕', '🍕', '🍕', '🍕', '🍕'];
                alert(emojis.join(' '));
              }}
            >
              Gerador de Pizza
            </button>
            <button 
              className="diversao-btn"
              onClick={() => {
                const cores = ['#ff3838', '#ffd93d', '#ff6b6b', '#ffa502'];
                document.body.style.setProperty('--cor-principal', cores[Math.floor(Math.random() * cores.length)]);
              }}
            >
              Mudar Cor (experimental)
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contato;

