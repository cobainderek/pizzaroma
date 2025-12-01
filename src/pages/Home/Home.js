import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import bannerImage from '../../assets/banner.png';
import bannerCombos from '../../assets/bannerdecombos1.png';

// Importar imagens dos destaques
import imgComboDia from '../../assets/pizzamaiscocalata.jpg';
import imgPepperoni from '../../assets/pizzapeperoni.jpg';
import img4Queijos from '../../assets/Pizza-Quatro-Queijos.jpg';

// Importar imagens para pizzas individuais (média e grande)
import imgCalabresa from '../../assets/pizzacalabresa.jpg';
import imgFrangoCatupiry from '../../assets/pizzafrangocomcatupiru.jpg';
import imgPortuguesa from '../../assets/pizzaportuguesa.jpg';

// Importar imagens dos lançamentos
import imgKitKat from '../../assets/pizzakitkat.jpg';
import imgSliderDoce from '../../assets/sliderdoce.jpg';

const Home = () => {
  const navigate = useNavigate();
  const [tipoPedido, setTipoPedido] = useState('delivery');
  const [carrinho, setCarrinho] = useState([]);
  const [itemAdicionado, setItemAdicionado] = useState(null);
  const [mostrarPopup, setMostrarPopup] = useState(false);

  // Carrega carrinho do localStorage ao montar
  useEffect(() => {
    const carrinhoSalvo = localStorage.getItem('carrinho');
    if (carrinhoSalvo) {
      try {
        setCarrinho(JSON.parse(carrinhoSalvo));
      } catch (e) {
        console.error('Erro ao carregar carrinho:', e);
      }
    }
  }, []);

  // Salva carrinho no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
  }, [carrinho]);

  const handleVerCardapioCompleto = () => {
    navigate('/cardapio');
  };

  // Função para adicionar item ao carrinho
  const adicionarAoCarrinho = (item, tipo = 'pizza', quantidade = 1) => {
    // Converte preço de string "R$ 39,90" para número
    const precoNumerico = parseFloat(item.preco?.replace('R$', '').replace(',', '.').trim() || item.precoBase?.replace('R$', '').replace(',', '.').trim() || '0');
    
    const novoItem = {
      id: item.id,
      nome: item.nome,
      preco: precoNumerico,
      quantidade,
      tipo,
      observacoes: '',
      complementos: [],
      ehMeiaMeia: false,
      segundoSaborId: null,
      segundoSaborNome: null,
      chaveUnica: `${item.id}-${tipo}-inteira--[]`,
    };

    setCarrinho((atual) => {
      // Verifica se já existe item igual
      const existente = atual.find((c) => c.chaveUnica === novoItem.chaveUnica);
      if (existente) {
        return atual.map((c) =>
          c.chaveUnica === novoItem.chaveUnica
            ? { ...c, quantidade: c.quantidade + quantidade }
            : c
        );
      }
      return [...atual, novoItem];
    });

    // Mostra popup de confirmação
    setItemAdicionado(item);
    setMostrarPopup(true);
  };

  const fecharPopup = () => {
    setMostrarPopup(false);
    setItemAdicionado(null);
  };

  const irParaCarrinho = () => {
    navigate('/cardapio');
    fecharPopup();
  };

  // Função para redirecionar para personalizar
  const handlePersonalizar = () => {
    navigate('/cardapio');
  };

  const destaques = [
    {
      id: 1,
      nome: 'Combo PizzaRoma do Dia',
      descricao: 'Pizza média + refrigerante lata',
      preco: 'R$ 39,90',
      tag: 'Promo',
      imagem: imgComboDia,
    },
    {
      id: 2,
      nome: 'PizzaRoma Pepperoni',
      descricao: 'Clássica com muito pepperoni e borda recheada',
      preco: 'R$ 49,90',
      tag: 'Mais pedida',
      imagem: imgPepperoni,
    },
    {
      id: 3,
      nome: 'PizzaRoma 4 Queijos',
      descricao: 'Mistura cremosa de queijos selecionados',
      preco: 'R$ 44,90',
      tag: 'Novo',
      imagem: img4Queijos,
    },
  ];

  const categoriasPizza = [
    {
      id: 1,
      nome: 'Pizza Individual (4 fatias)',
      descricao: 'Pizza com cerca de 19 cm de diâmetro, perfeita para 1 pessoa.',
      precoBase: 'R$ 29,90',
      imagem: imgCalabresa,
    },
    {
      id: 2,
      nome: 'Pizza Média (8 fatias)',
      descricao: 'Pizza com cerca de 30 cm de diâmetro, serve até 2 pessoas.',
      precoBase: 'R$ 49,90',
      imagem: imgFrangoCatupiry,
    },
    {
      id: 3,
      nome: 'Pizza Grande (12 fatias)',
      descricao: 'Pizza com cerca de 35 cm de diâmetro, ideal para compartilhar.',
      precoBase: 'R$ 69,90',
      imagem: imgPortuguesa,
    },
  ];

  const lancamentos = [
    {
      id: 1,
      nome: 'Pizza Doce KitKatRoma',
      descricao: 'Massa fininha com creme e pedaços de chocolate crocante.',
      precoBase: 'R$ 35,90',
      imagem: imgKitKat,
    },
    {
      id: 2,
      nome: 'Slider Roma Doce',
      descricao: 'Mini pizzas doces para compartilhar.',
      precoBase: 'R$ 24,90',
      imagem: imgSliderDoce,
    },
  ];

  return (
    <main className="home-page">
      {/* Popup de item adicionado ao carrinho */}
      {mostrarPopup && itemAdicionado && (
        <div className="popup-carrinho-overlay" onClick={fecharPopup}>
          <div className="popup-carrinho" onClick={(e) => e.stopPropagation()}>
            <div className="popup-carrinho-icon">✅</div>
            <h3 className="popup-carrinho-titulo">Item Adicionado!</h3>
            <p className="popup-carrinho-item">{itemAdicionado.nome}</p>
            <p className="popup-carrinho-mensagem">foi adicionado ao seu carrinho</p>
            <div className="popup-carrinho-botoes">
              <button className="popup-carrinho-btn-continuar" onClick={fecharPopup}>
                Continuar Comprando
              </button>
              <button className="popup-carrinho-btn-carrinho" onClick={irParaCarrinho}>
                Ver Carrinho
              </button>
            </div>
            <button className="popup-carrinho-fechar" onClick={fecharPopup}>
              ×
            </button>
          </div>
        </div>
      )}
      <section className="hero" style={{ backgroundImage: `url(${bannerImage})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h2>🍕 Bem-vindo ao PizzaRoma! 🍕</h2>
          <p>Sua fome, nossa missão</p>
          <button className="cta-button" onClick={handleVerCardapioCompleto}>
            <span>Ver Cardápio</span>
            <span className="button-icon">→</span>
          </button>
        </div>
      </section>

      <div className="home-container">
        {/* Barra de contexto de pedido */}
        <section className="pedido-contexto">
          <div className="pedido-opcoes">
            <button
              className={`pedido-pill ${tipoPedido === 'delivery' ? 'active' : ''}`}
              onClick={() => setTipoPedido('delivery')}
            >
              🚗 Delivery
            </button>
            <button
              className={`pedido-pill ${tipoPedido === 'retirada' ? 'active' : ''}`}
              onClick={() => setTipoPedido('retirada')}
            >
              📍 Retirada
            </button>
          </div>
          <div className="pedido-endereco">
            <span className="endereco-icon">📍</span>
            <span>Endereço selecionado: Seu endereço PizzaRoma</span>
          </div>
        </section>

        {/* Banner de destaque */}
        <section
          className="home-banner"
          style={{ backgroundImage: `url(${bannerCombos})` }}
        >
          <div className="banner-content">
          </div>
        </section>

        {/* Seção Destaques */}
        <section className="home-section">
          <div className="section-header">
            <h2 className="section-title">⭐ Destaques</h2>
            <a href="#todos" className="section-link">Ver todos</a>
          </div>
          <div className="cards-grid">
            {destaques.map((item) => (
              <div key={item.id} className="card-destaque">
                <div className="card-badge">{item.tag}</div>
                {item.imagem && (
                  <div className="card-imagem-container">
                    <img src={item.imagem} alt={item.nome} className="card-imagem" />
                  </div>
                )}
                <div className="card-content">
                  <h3 className="card-nome">{item.nome}</h3>
                  <p className="card-descricao">{item.descricao}</p>
                  <div className="card-preco">{item.preco}</div>
                  <button 
                    className="card-button" 
                    onClick={() => adicionarAoCarrinho(item, 'combo', 1)}
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seção Pizzas */}
        <section className="home-section">
          <div className="section-header">
            <h2 className="section-title">🍕 Pizzas</h2>
          </div>
          <div className="cards-grid">
            {categoriasPizza.map((item) => (
              <div key={item.id} className="card-pizza">
                {item.imagem && (
                  <div className="card-imagem-container">
                    <img src={item.imagem} alt={item.nome} className="card-imagem" />
                  </div>
                )}
                <div className="card-content">
                  <h3 className="card-nome">{item.nome}</h3>
                  <p className="card-descricao">{item.descricao}</p>
                  <div className="card-preco-base">
                    A partir de <strong>{item.precoBase}</strong>
                  </div>
                  <button 
                    className="card-button" 
                    onClick={handlePersonalizar}
                  >
                    Personalizar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Seção Lançamentos */}
        <section className="home-section">
          <div className="section-header">
            <h2 className="section-title">✨ Lançamentos PizzaRoma</h2>
          </div>
          <div className="cards-grid">
            {lancamentos.map((item) => (
              <div key={item.id} className="card-pizza">
                {item.imagem && (
                  <div className="card-imagem-container">
                    <img src={item.imagem} alt={item.nome} className="card-imagem" />
                  </div>
                )}
                <div className="card-content">
                  <h3 className="card-nome">{item.nome}</h3>
                  <p className="card-descricao">{item.descricao}</p>
                  <div className="card-preco-base">
                    A partir de <strong>{item.precoBase}</strong>
                  </div>
                  <button 
                    className="card-button" 
                    onClick={handlePersonalizar}
                  >
                    Personalizar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Botão Ver Cardápio Completo */}
        <section className="home-full-section">
          <button className="home-full-button" onClick={handleVerCardapioCompleto}>
            Ver cardápio completo
          </button>
        </section>
      </div>
    </main>
  );
};

export default Home;

