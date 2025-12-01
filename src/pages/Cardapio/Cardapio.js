import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cardapio.css';

// Importar imagens das pizzas
import imgPepperoni from '../../assets/pizzapeperoni.jpg';
import img4Queijos from '../../assets/Pizza-Quatro-Queijos.jpg';
import imgFrangoCatupiry from '../../assets/pizzafrangocomcatupiru.jpg';
import imgCalabresa from '../../assets/pizzacalabresa.jpg';
import imgPortuguesa from '../../assets/pizzaportuguesa.jpg';
import imgMargherita from '../../assets/pizzamargherita.jpeg';
import imgBacon from '../../assets/pizzabaconcrispy.jpg';
import imgChocolate from '../../assets/pizzadocechocolate.jpg';

// Importar imagens das bebidas
import imgCocaLata from '../../assets/cocacola.png';
import imgGuarana from '../../assets/Guarana.png';
import imgCoca2L from '../../assets/coca-cola-2-litros.jpg';
import imgSucoLaranja from '../../assets/sucolaranja.jpeg';
import imgSucoUva from '../../assets/sucodeuva.jpg';
import imgAguaMineral from '../../assets/aguamineral.jpeg';
import imgAguaGas from '../../assets/aguacomgas.jpg';
import imgMonsterVerde from '../../assets/monsterverde.jpg';
import imgMonsterMango from '../../assets/monstermangoloco.jpg';

const PIZZAS = [
  {
    id: 'pz-combo-dia',
    nome: 'Combo PizzaRoma do Dia',
    descricao: 'Pizza média + refrigerante lata',
    preco: 39.9,
    tag: 'Promo',
    categoria: 'combo',
    imagem: imgPepperoni, // Imagem padrão para combo
  },
  {
    id: 'pz-pepperoni',
    nome: 'PizzaRoma Pepperoni',
    descricao: 'Clássica com muito pepperoni e borda recheada',
    preco: 49.9,
    tag: 'Mais pedida',
    categoria: 'pizza',
    imagem: imgPepperoni,
  },
  {
    id: 'pz-4queijos',
    nome: 'PizzaRoma 4 Queijos',
    descricao: 'Mistura cremosa de queijos selecionados',
    preco: 44.9,
    tag: 'Novo',
    categoria: 'pizza',
    imagem: img4Queijos,
  },
  {
    id: 'pz-frango-catupiry',
    nome: 'Frango com Catupiry Roma',
    descricao: 'Frango desfiado, catupiry e milho verde',
    preco: 46.9,
    categoria: 'pizza',
    imagem: imgFrangoCatupiry,
  },
  {
    id: 'pz-calabresa',
    nome: 'Calabresa Tradicional',
    descricao: 'Calabresa fatiada, cebola roxa e azeitonas',
    preco: 42.9,
    categoria: 'pizza',
    imagem: imgCalabresa,
  },
  {
    id: 'pz-portuguesa',
    nome: 'Portuguesa Roma',
    descricao: 'Presunto, ovos, cebola, azeitona e ervilha',
    preco: 48.9,
    categoria: 'pizza',
    imagem: imgPortuguesa,
  },
  {
    id: 'pz-margherita',
    nome: 'Margherita Roma',
    descricao: 'Molho de tomate, mussarela, manjericão fresco e azeite',
    preco: 41.9,
    categoria: 'pizza',
    imagem: imgMargherita,
  },
  {
    id: 'pz-bacon',
    nome: 'Bacon Crispy Roma',
    descricao: 'Bacon crocante, mussarela e cebola caramelizada',
    preco: 47.9,
    categoria: 'pizza',
    imagem: imgBacon,
  },
  {
    id: 'pz-chocolate',
    nome: 'Pizza Doce Chocolate',
    descricao: 'Chocolate derretido, morangos e leite condensado',
    preco: 38.9,
    categoria: 'pizza',
    imagem: imgChocolate,
  },
];

const BEBIDAS = [
  {
    id: 'ref-coca-lata',
    nome: 'Coca-Cola Lata 350ml',
    descricao: 'Refrigerante gelado para acompanhar sua pizza.',
    preco: 6.9,
    tipo: 'Refrigerante',
    imagem: imgCocaLata,
  },
  {
    id: 'ref-guarana-lata',
    nome: 'Guaraná Lata 350ml',
    descricao: 'Clássico guaraná brasileiro bem gelado.',
    preco: 5.9,
    tipo: 'Refrigerante',
    imagem: imgGuarana,
  },
  {
    id: 'ref-coca-2l',
    nome: 'Coca-Cola 2L',
    descricao: 'Perfeita para compartilhar com a galera.',
    preco: 14.9,
    tipo: 'Refrigerante',
    imagem: imgCoca2L,
  },
  {
    id: 'suco-laranja',
    nome: 'Suco de Laranja 300ml',
    descricao: 'Suco de laranja natural, bem refrescante.',
    preco: 8.9,
    tipo: 'Suco',
    imagem: imgSucoLaranja,
  },
  {
    id: 'suco-uva',
    nome: 'Suco de Uva 300ml',
    descricao: 'Suco de uva integral, sem adição de açúcar.',
    preco: 9.9,
    tipo: 'Suco',
    imagem: imgSucoUva,
  },
  {
    id: 'agua-sem-gas',
    nome: 'Água Mineral 500ml',
    descricao: 'Água sem gás.',
    preco: 4.5,
    tipo: 'Água',
    imagem: imgAguaMineral,
  },
  {
    id: 'agua-com-gas',
    nome: 'Água com Gás 500ml',
    descricao: 'Água gaseificada.',
    preco: 4.9,
    tipo: 'Água',
    imagem: imgAguaGas,
  },
  {
    id: 'monster-green',
    nome: 'Monster Energy Green 473ml',
    descricao: 'Clássico energético Monster para turbinar seu dia.',
    preco: 12.9,
    tipo: 'Monster',
    imagem: imgMonsterVerde,
  },
  {
    id: 'monster-mango',
    nome: 'Monster Mango Loco 473ml',
    descricao: 'Sabor tropical com muita energia.',
    preco: 13.9,
    tipo: 'Monster',
    imagem: imgMonsterMango,
  },
];

const CUPONS = {
  PIZZAROMA10: {
    codigo: 'PIZZAROMA10',
    descricao: '10% de desconto no total do pedido',
    tipo: 'percentual',
    valor: 10,
  },
  MONSTER2X: {
    codigo: 'MONSTER2X',
    descricao: 'Leve 2 Monsters e ganhe 20% de desconto neles',
    tipo: 'monster',
    valor: 20,
  },
};

const COMPLEMENTOS_PIZZA = [
  'Extra queijo',
  'Bacon crocante',
  'Catupiry na borda',
  'Cebola roxa',
  'Azeitona extra',
];

const Cardapio = () => {
  const navigate = useNavigate();
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('tudo');
  const [carrinho, setCarrinho] = useState(() => {
    // Carrega carrinho do localStorage ao inicializar
    const carrinhoSalvo = localStorage.getItem('carrinho');
    if (carrinhoSalvo) {
      try {
        return JSON.parse(carrinhoSalvo);
      } catch (e) {
        console.error('Erro ao carregar carrinho:', e);
        return [];
      }
    }
    return [];
  });
  const [cupomDigitado, setCupomDigitado] = useState('');
  const [cupomAplicado, setCupomAplicado] = useState(null);
  const [pizzaSelecionada, setPizzaSelecionada] = useState(null);
  const [quantidadePizza, setQuantidadePizza] = useState(1);
  const [observacoesPizza, setObservacoesPizza] = useState('');
  const [complementosPizza, setComplementosPizza] = useState([]);
  const [ehMeiaMeia, setEhMeiaMeia] = useState(false);
  const [segundoSabor, setSegundoSabor] = useState(null);

  // Salva carrinho no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
  }, [carrinho]);

  const itensFiltrados = useMemo(() => {
    if (categoriaSelecionada === 'tudo') return PIZZAS;
    if (categoriaSelecionada === 'combos') {
      return PIZZAS.filter((p) => p.categoria === 'combo');
    }
    return PIZZAS.filter((p) => p.categoria === 'pizza');
  }, [categoriaSelecionada]);

  const adicionarAoCarrinho = (item, tipo = 'pizza', quantidade = 1, extras = {}) => {
    setCarrinho((atual) => {
      const chaveUnica = `${item.id}-${tipo}-${extras.ehMeiaMeia ? `meia-${extras.segundoSaborId}` : 'inteira'}-${extras.observacoes || ''}-${JSON.stringify(extras.complementos || [])}`;
      
      const mesmaConfig = (c) => c.chaveUnica === chaveUnica;

      const existente = atual.find(mesmaConfig);
      if (existente) {
        return atual.map((c) =>
          mesmaConfig(c)
            ? { ...c, quantidade: c.quantidade + quantidade }
            : c,
        );
      }
      const nomeFinal = extras.ehMeiaMeia && extras.segundoSaborNome
        ? `1/2 ${item.nome} + 1/2 ${extras.segundoSaborNome}`
        : item.nome;

      return [
        ...atual,
        {
          id: item.id,
          nome: nomeFinal,
          preco: item.preco ?? item.precoBase,
          quantidade,
          tipo,
          observacoes: extras.observacoes || '',
          complementos: extras.complementos || [],
          ehMeiaMeia: extras.ehMeiaMeia || false,
          segundoSaborId: extras.segundoSaborId || null,
          segundoSaborNome: extras.segundoSaborNome || null,
          chaveUnica,
        },
      ];
    });
  };

  const abrirModalPizza = (item) => {
    setPizzaSelecionada(item);
    setQuantidadePizza(1);
    setObservacoesPizza('');
    setComplementosPizza([]);
    setEhMeiaMeia(false);
    setSegundoSabor(null);
  };

  const fecharModalPizza = () => {
    setPizzaSelecionada(null);
  };

  const toggleComplemento = (nome) => {
    setComplementosPizza((atual) =>
      atual.includes(nome)
        ? atual.filter((c) => c !== nome)
        : [...atual, nome],
    );
  };

  const confirmarPizzaPersonalizada = () => {
    if (!pizzaSelecionada) return;
    if (ehMeiaMeia && !segundoSabor) {
      alert('Por favor, selecione o segundo sabor para pizza meia a meia.');
      return;
    }
    adicionarAoCarrinho(pizzaSelecionada, 'pizza', quantidadePizza, {
      observacoes: observacoesPizza,
      complementos: complementosPizza,
      ehMeiaMeia: ehMeiaMeia,
      segundoSaborId: segundoSabor?.id || null,
      segundoSaborNome: segundoSabor?.nome || null,
    });
    fecharModalPizza();
  };

  const atualizarQuantidade = (id, tipo, delta, chaveUnica = null) => {
    setCarrinho((atual) =>
      atual
        .map((item) => {
          const match = chaveUnica
            ? item.chaveUnica === chaveUnica
            : item.id === id && item.tipo === tipo;
          return match
            ? { ...item, quantidade: item.quantidade + delta }
            : item;
        })
        .filter((item) => item.quantidade > 0)
    );
  };

  const removerItem = (chaveUnicaOuId, tipo) => {
    setCarrinho((atual) => 
      atual.filter((item) => 
        item.chaveUnica 
          ? item.chaveUnica !== chaveUnicaOuId
          : !(item.id === chaveUnicaOuId && item.tipo === tipo)
      )
    );
  };

  const limparCarrinho = () => {
    setCarrinho([]);
    setCupomAplicado(null);
  };

  const aplicarCupom = (e) => {
    e.preventDefault();
    const codigo = cupomDigitado.trim().toUpperCase();
    if (!codigo || !CUPONS[codigo]) {
      alert('Cupom inválido.');
      setCupomAplicado(null);
      return;
    }
    setCupomAplicado(CUPONS[codigo]);
  };

  const subtotal = useMemo(
    () => carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0),
    [carrinho]
  );

  const desconto = useMemo(() => {
    if (!cupomAplicado) return 0;
    if (cupomAplicado.tipo === 'percentual') {
      return (subtotal * cupomAplicado.valor) / 100;
    }
    if (cupomAplicado.tipo === 'monster') {
      const totalMonster = carrinho
        .filter((item) => item.tipo === 'bebida' && item.id.startsWith('monster'))
        .reduce((acc, item) => acc + item.preco * item.quantidade, 0);
      return (totalMonster * cupomAplicado.valor) / 100;
    }
    return 0;
  }, [cupomAplicado, subtotal, carrinho]);

  const total = Math.max(subtotal - desconto, 0);

  const totalItens = useMemo(
    () => carrinho.reduce((acc, item) => acc + item.quantidade, 0),
    [carrinho]
  );

  return (
    <main className="cardapio-page">
      <div className="cardapio-container">
        <header className="cardapio-header">
          <div>
            <h1>Cardápio PizzaRoma</h1>
            <p>Escolha suas pizzas, bebidas e monte seu pedido do seu jeito.</p>
          </div>
          <div className="cardapio-resumo-header">
            <span>{totalItens} itens</span>
            <span>Total parcial: R$ {subtotal.toFixed(2).replace('.', ',')}</span>
          </div>
        </header>

        <div className="cardapio-layout">
          <section className="cardapio-main">
            <div className="filtros-categorias">
              <button
                className={`filtro-chip ${
                  categoriaSelecionada === 'tudo' ? 'ativo' : ''
                }`}
                onClick={() => setCategoriaSelecionada('tudo')}
              >
                Tudo
              </button>
              <button
                className={`filtro-chip ${
                  categoriaSelecionada === 'combos' ? 'ativo' : ''
                }`}
                onClick={() => setCategoriaSelecionada('combos')}
              >
                Combos
              </button>
              <button
                className={`filtro-chip ${
                  categoriaSelecionada === 'pizzas' ? 'ativo' : ''
                }`}
                onClick={() => setCategoriaSelecionada('pizzas')}
              >
                Pizzas
              </button>
            </div>

            <section className="cardapio-section">
              <div className="section-header">
                <h2>🍕 Pizzas & Combos</h2>
              </div>
              <div className="grid-produtos">
                {itensFiltrados.map((item) => (
                  <div key={item.id} className="produto-card">
                    {item.tag && <span className="produto-tag">{item.tag}</span>}
                    {item.imagem && (
                      <div className="produto-imagem-container">
                        <img src={item.imagem} alt={item.nome} className="produto-imagem" />
                      </div>
                    )}
                    <h3>{item.nome}</h3>
                    <p className="produto-descricao">{item.descricao}</p>
                    <div className="produto-preco">
                      R$ {item.preco.toFixed(2).replace('.', ',')}
                    </div>
                    <button
                      className="produto-botao"
                      onClick={() => abrirModalPizza(item)}
                    >
                      Personalizar e adicionar
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="cardapio-section">
              <div className="section-header">
                <h2>🥤 Bebidas</h2>
              </div>

              <div className="bebidas-grupo">
                <h3 className="bebidas-subtitulo">Refrigerantes</h3>
                <div className="grid-produtos">
                  {BEBIDAS.filter((b) => b.tipo === 'Refrigerante').map((item) => (
                    <div key={item.id} className="produto-card">
                      {item.imagem && (
                        <div className="produto-imagem-container">
                          <img src={item.imagem} alt={item.nome} className="produto-imagem" />
                        </div>
                      )}
                      <h4>{item.nome}</h4>
                      <p className="produto-descricao">{item.descricao}</p>
                      <div className="produto-preco">
                        R$ {item.preco.toFixed(2).replace('.', ',')}
                      </div>
                      <button
                        className="produto-botao"
                        onClick={() => adicionarAoCarrinho(item, 'bebida')}
                      >
                        Adicionar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bebidas-grupo">
                <h3 className="bebidas-subtitulo">Sucos</h3>
                <div className="grid-produtos">
                  {BEBIDAS.filter((b) => b.tipo === 'Suco').map((item) => (
                    <div key={item.id} className="produto-card">
                      {item.imagem && (
                        <div className="produto-imagem-container">
                          <img src={item.imagem} alt={item.nome} className="produto-imagem" />
                        </div>
                      )}
                      <h4>{item.nome}</h4>
                      <p className="produto-descricao">{item.descricao}</p>
                      <div className="produto-preco">
                        R$ {item.preco.toFixed(2).replace('.', ',')}
                      </div>
                      <button
                        className="produto-botao"
                        onClick={() => adicionarAoCarrinho(item, 'bebida')}
                      >
                        Adicionar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bebidas-grupo">
                <h3 className="bebidas-subtitulo">Água</h3>
                <div className="grid-produtos">
                  {BEBIDAS.filter((b) => b.tipo === 'Água').map((item) => (
                    <div key={item.id} className="produto-card">
                      {item.imagem && (
                        <div className="produto-imagem-container">
                          <img src={item.imagem} alt={item.nome} className="produto-imagem" />
                        </div>
                      )}
                      <h4>{item.nome}</h4>
                      <p className="produto-descricao">{item.descricao}</p>
                      <div className="produto-preco">
                        R$ {item.preco.toFixed(2).replace('.', ',')}
                      </div>
                      <button
                        className="produto-botao"
                        onClick={() => adicionarAoCarrinho(item, 'bebida')}
                      >
                        Adicionar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bebidas-grupo">
                <h3 className="bebidas-subtitulo">Monster Energy</h3>
                <div className="grid-produtos">
                  {BEBIDAS.filter((b) => b.tipo === 'Monster').map((item) => (
                    <div key={item.id} className="produto-card">
                      {item.imagem && (
                        <div className="produto-imagem-container">
                          <img src={item.imagem} alt={item.nome} className="produto-imagem" />
                        </div>
                      )}
                      <h4>{item.nome}</h4>
                      <p className="produto-descricao">{item.descricao}</p>
                      <div className="produto-preco">
                        R$ {item.preco.toFixed(2).replace('.', ',')}
                      </div>
                      <button
                        className="produto-botao"
                        onClick={() => adicionarAoCarrinho(item, 'bebida')}
                      >
                        Adicionar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </section>

          <aside className="cardapio-carrinho">
            <h2>🧺 Seu carrinho</h2>

            {carrinho.length === 0 ? (
              <p className="carrinho-vazio">
                Seu carrinho está vazio. Adicione pizzas e bebidas para começar.
              </p>
            ) : (
              <>
                <ul className="carrinho-lista">
                  {carrinho.map((item, index) => (
                    <li key={item.chaveUnica || `${item.id}-${item.tipo}-${index}`} className="carrinho-item">
                      <div>
                        <p className="carrinho-nome">
                          {item.nome}{' '}
                          <span className="carrinho-tipo">
                            {item.tipo === 'pizza' ? 'Pizza/Combo' : 'Bebida'}
                          </span>
                        </p>
                        <p className="carrinho-preco-unit">
                          R$ {item.preco.toFixed(2).replace('.', ',')} / un
                        </p>
                        {item.complementos && item.complementos.length > 0 && (
                          <p className="carrinho-extra">
                            Extras: {item.complementos.join(', ')}
                          </p>
                        )}
                        {item.observacoes && (
                          <p className="carrinho-extra">
                            Obs: {item.observacoes}
                          </p>
                        )}
                      </div>
                      <div className="carrinho-controles">
                        <button
                          onClick={() => atualizarQuantidade(item.id, item.tipo, -1, item.chaveUnica)}
                        >
                          -
                        </button>
                        <span>{item.quantidade}</span>
                        <button
                          onClick={() => atualizarQuantidade(item.id, item.tipo, 1, item.chaveUnica)}
                        >
                          +
                        </button>
                        <button
                          className="carrinho-remover"
                          onClick={() => removerItem(item.chaveUnica || item.id, item.tipo)}
                        >
                          x
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="carrinho-cupom">
                  <form onSubmit={aplicarCupom}>
                    <label htmlFor="cupom">Cupom de desconto</label>
                    <div className="cupom-input-linha">
                      <input
                        id="cupom"
                        type="text"
                        placeholder="Ex: PIZZAROMA10"
                        value={cupomDigitado}
                        onChange={(e) => setCupomDigitado(e.target.value)}
                      />
                      <button type="submit">Aplicar</button>
                    </div>
                    {cupomAplicado && (
                      <p className="cupom-aplicado">
                        Cupom aplicado: <strong>{cupomAplicado.codigo}</strong> —{' '}
                        {cupomAplicado.descricao}
                      </p>
                    )}
                  </form>
                </div>

                <div className="carrinho-resumo">
                  <div className="linha-resumo">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="linha-resumo">
                    <span>Desconto</span>
                    <span>- R$ {desconto.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="linha-resumo total">
                    <span>Total</span>
                    <span>R$ {total.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                <div className="carrinho-acoes">
                  <button className="btn-limpar" onClick={limparCarrinho}>
                    Limpar carrinho
                  </button>
                  <button 
                    className="btn-finalizar" 
                    disabled={carrinho.length === 0}
                    onClick={() => navigate('/checkout', {
                      state: {
                        carrinho,
                        subtotal,
                        desconto,
                        total,
                      }
                    })}
                  >
                    Finalizar pedido
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      </div>

      {pizzaSelecionada && (
        <div className="pizza-modal-backdrop" onClick={fecharModalPizza}>
          <div
            className="pizza-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pizza-modal-header">
              <h2>Personalizar pedido</h2>
            </div>
            <div className="pizza-modal-content">
              {pizzaSelecionada.imagem && (
                <div className="pizza-modal-imagem-container">
                  <img 
                    src={pizzaSelecionada.imagem} 
                    alt={pizzaSelecionada.nome} 
                    className="pizza-modal-imagem" 
                  />
                </div>
              )}
              <p className="pizza-modal-nome">{pizzaSelecionada.nome}</p>
              <p className="pizza-modal-descricao">
                {pizzaSelecionada.descricao}
              </p>

            <div className="pizza-modal-section">
              <h3>Quantidade</h3>
              <div className="pizza-quantidade-controle">
                <button
                  onClick={() =>
                    setQuantidadePizza((q) => (q > 1 ? q - 1 : 1))
                  }
                >
                  -
                </button>
                <span>{quantidadePizza}</span>
                <button
                  onClick={() =>
                    setQuantidadePizza((q) => q + 1)
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div className="pizza-modal-section">
              <h3>Tipo de pizza</h3>
              <div className="pizza-tipo-opcoes">
                <button
                  type="button"
                  className={`pizza-tipo-chip ${!ehMeiaMeia ? 'ativo' : ''}`}
                  onClick={() => {
                    setEhMeiaMeia(false);
                    setSegundoSabor(null);
                  }}
                >
                  Pizza inteira
                </button>
                <button
                  type="button"
                  className={`pizza-tipo-chip ${ehMeiaMeia ? 'ativo' : ''}`}
                  onClick={() => setEhMeiaMeia(true)}
                >
                  Meia a meia (1/2 + 1/2)
                </button>
              </div>
              {ehMeiaMeia && (
                <div className="pizza-segundo-sabor">
                  <label htmlFor="segundo-sabor">Escolha o segundo sabor:</label>
                  <select
                    id="segundo-sabor"
                    value={segundoSabor?.id || ''}
                    onChange={(e) => {
                      const sabor = PIZZAS.find((p) => p.id === e.target.value && p.categoria === 'pizza');
                      setSegundoSabor(sabor || null);
                    }}
                  >
                    <option value="">Selecione...</option>
                    {PIZZAS.filter((p) => p.categoria === 'pizza' && p.id !== pizzaSelecionada.id).map((pizza) => (
                      <option key={pizza.id} value={pizza.id}>
                        {pizza.nome}
                      </option>
                    ))}
                  </select>
                  {segundoSabor && (
                    <p className="pizza-segundo-sabor-info">
                      <strong>1/2 {pizzaSelecionada.nome}</strong> + <strong>1/2 {segundoSabor.nome}</strong>
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="pizza-modal-section">
              <h3>Complementos</h3>
              <div className="pizza-complementos">
                {COMPLEMENTOS_PIZZA.map((nome) => (
                  <button
                    key={nome}
                    type="button"
                    className={`pizza-complemento-chip ${
                      complementosPizza.includes(nome) ? 'ativo' : ''
                    }`}
                    onClick={() => toggleComplemento(nome)}
                  >
                    {nome}
                  </button>
                ))}
              </div>
            </div>

            <div className="pizza-modal-section">
              <h3>Observações</h3>
              <textarea
                rows={2}
                placeholder="Ex: Tirar cebola, cortar em 8 fatias, etc."
                value={observacoesPizza}
                onChange={(e) => setObservacoesPizza(e.target.value)}
              />
            </div>
            </div>

            <div className="pizza-modal-acoes">
              <button
                type="button"
                className="btn-cancelar"
                onClick={fecharModalPizza}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn-confirmar"
                onClick={confirmarPizzaPersonalizada}
              >
                Adicionar {quantidadePizza} ao carrinho
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Cardapio;
