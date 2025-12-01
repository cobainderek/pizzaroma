import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const carrinho = location.state?.carrinho || [];
  const total = location.state?.total || 0;
  const subtotal = location.state?.subtotal || 0;
  const desconto = location.state?.desconto || 0;

  const [dadosEntrega, setDadosEntrega] = useState({
    nome: '',
    telefone: '',
    endereco: '',
    complemento: '',
    observacoes: '',
    formaPagamento: 'dinheiro',
  });

  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);
  const [numeroPedido] = useState(Math.floor(Math.random() * 10000) + 1000);

  const handleChange = (e) => {
    setDadosEntrega({
      ...dadosEntrega,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPedidoFinalizado(true);
  };

  const taxaEntrega = 5.0;
  const totalFinal = total + taxaEntrega;

  if (carrinho.length === 0 && !pedidoFinalizado) {
    return (
      <main className="checkout-page">
        <div className="checkout-container">
          <div className="checkout-vazio">
            <div className="checkout-vazio-icon">🛒</div>
            <h2>Seu carrinho está vazio!</h2>
            <p>Adicione alguns itens deliciosos antes de finalizar o pedido.</p>
            <button className="checkout-button-voltar" onClick={() => navigate('/cardapio')}>
              Ver Cardápio
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (pedidoFinalizado) {
    return (
      <main className="checkout-page">
        <div className="checkout-container">
          <div className="checkout-sucesso">
            <div className="checkout-sucesso-icon">✅</div>
            <h1>Pedido Confirmado! 🍕</h1>
            <div className="checkout-numero-pedido">
              <p>Número do Pedido</p>
              <h2>#{numeroPedido}</h2>
            </div>
            <p className="checkout-mensagem">
              Seu pedido foi recebido e está sendo preparado com muito carinho! 
              Em breve você receberá uma confirmação no WhatsApp.
            </p>
            <div className="checkout-resumo-final">
              <h3>Resumo do Pedido</h3>
              <div className="checkout-itens-final">
                {carrinho.map((item, index) => (
                  <div key={index} className="checkout-item-final">
                    <span>{item.quantidade}x {item.nome}</span>
                    <span>R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
                  </div>
                ))}
              </div>
              <div className="checkout-total-final">
                <span>Total: R$ {totalFinal.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
            <div className="checkout-acoes-final">
              <button className="checkout-button-primario" onClick={() => navigate('/home')}>
                Voltar ao Início
              </button>
              <button className="checkout-button-secundario" onClick={() => navigate('/cardapio')}>
                Fazer Novo Pedido
              </button>
            </div>
            <p className="checkout-aviso">
              ⚠️ Lembrete: Este é um protótipo! Seu pedido não foi realmente enviado. 
              Mas se quiser pedir uma pizza de verdade, chama a gente no WhatsApp! 😉
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <h1>🍕 Finalizar Pedido</h1>
          <p>Confira seus itens e preencha os dados de entrega</p>
        </div>

        <div className="checkout-content">
          <div className="checkout-form-section">
            <h2>Dados de Entrega</h2>
            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="checkout-form-group">
                <label htmlFor="nome">Nome completo *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={dadosEntrega.nome}
                  onChange={handleChange}
                  placeholder="Seu nome"
                  required
                />
              </div>

              <div className="checkout-form-group">
                <label htmlFor="telefone">Telefone/WhatsApp *</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={dadosEntrega.telefone}
                  onChange={handleChange}
                  placeholder="(00) 00000-0000"
                  required
                />
              </div>

              <div className="checkout-form-group">
                <label htmlFor="endereco">Endereço completo *</label>
                <input
                  type="text"
                  id="endereco"
                  name="endereco"
                  value={dadosEntrega.endereco}
                  onChange={handleChange}
                  placeholder="Rua, número, bairro"
                  required
                />
              </div>

              <div className="checkout-form-group">
                <label htmlFor="complemento">Complemento (opcional)</label>
                <input
                  type="text"
                  id="complemento"
                  name="complemento"
                  value={dadosEntrega.complemento}
                  onChange={handleChange}
                  placeholder="Apartamento, bloco, referência..."
                />
              </div>

              <div className="checkout-form-group">
                <label htmlFor="formaPagamento">Forma de Pagamento *</label>
                <select
                  id="formaPagamento"
                  name="formaPagamento"
                  value={dadosEntrega.formaPagamento}
                  onChange={handleChange}
                  required
                >
                  <option value="dinheiro">Dinheiro</option>
                  <option value="pix">PIX</option>
                  <option value="cartao">Cartão de Crédito/Débito</option>
                  <option value="cartao-entrega">Cartão na Entrega</option>
                </select>
              </div>

              <div className="checkout-form-group">
                <label htmlFor="observacoes">Observações do pedido (opcional)</label>
                <textarea
                  id="observacoes"
                  name="observacoes"
                  value={dadosEntrega.observacoes}
                  onChange={handleChange}
                  placeholder="Ex: Não tocar a campainha, deixar na portaria..."
                  rows={3}
                />
              </div>

              <button type="submit" className="checkout-button-finalizar">
                <span>Confirmar Pedido</span>
                <span className="checkout-button-icon">🍕</span>
              </button>
            </form>
          </div>

          <div className="checkout-resumo-section">
            <h2>Resumo do Pedido</h2>
            <div className="checkout-itens">
              {carrinho.map((item, index) => (
                <div key={index} className="checkout-item">
                  <div className="checkout-item-info">
                    <span className="checkout-item-quantidade">{item.quantidade}x</span>
                    <div className="checkout-item-detalhes">
                      <p className="checkout-item-nome">{item.nome}</p>
                      {item.complementos && item.complementos.length > 0 && (
                        <p className="checkout-item-extras">Extras: {item.complementos.join(', ')}</p>
                      )}
                      {item.observacoes && (
                        <p className="checkout-item-extras">Obs: {item.observacoes}</p>
                      )}
                    </div>
                  </div>
                  <span className="checkout-item-preco">
                    R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>

            <div className="checkout-totais">
              <div className="checkout-linha-total">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              {desconto > 0 && (
                <div className="checkout-linha-total checkout-desconto">
                  <span>Desconto</span>
                  <span>- R$ {desconto.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="checkout-linha-total">
                <span>Taxa de entrega</span>
                <span>R$ {taxaEntrega.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="checkout-linha-total checkout-total-final">
                <span>Total</span>
                <span>R$ {totalFinal.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            <button 
              className="checkout-button-voltar" 
              onClick={() => navigate('/cardapio')}
            >
              ← Voltar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;

