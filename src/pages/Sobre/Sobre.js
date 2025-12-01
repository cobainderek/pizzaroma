import './Sobre.css';

const Sobre = () => {
  return (
    <main className="sobre-page">
      <div className="sobre-container">
        <h1 className="sobre-title">Sobre o PizzaRoma</h1>
        
        <section className="sobre-content">
          <div className="sobre-text">
            <p>
              O PizzaRoma é um projeto acadêmico criado por <strong>Derek Cobain</strong> e <strong>Dyone Nunes</strong> durante a disciplina de Interação Humano-Computador (IHC). A ideia nasceu com um objetivo simples: transformar um sistema comum de autoatendimento de pizzaria em uma experiência moderna, acessível e divertida.
            </p>
            
            <p>
              O foco do PizzaRoma sempre foi unir boa usabilidade, acessibilidade e design intuitivo, criando uma interface clara e amigável para todos os tipos de usuários — desde quem está com pressa querendo fazer um pedido rápido até pessoas que dependem de ferramentas assistivas, como o VLibras, integrado em todo o sistema.
            </p>
            
            <p>
              Apesar de ser um projeto acadêmico, nós tratamos o desenvolvimento como algo profissional: cuidamos do visual, da organização do código, da experiência do usuário e da coerência entre todas as telas.
            </p>
            
            <p>
              O PizzaRoma representa nossa visão de como a tecnologia pode ser simples, inclusiva e eficiente.
            </p>
          </div>
        </section>

        <section className="sobre-history">
          <h2>Nossa História</h2>
          <p>
            Nós — <strong>Derek Cobain</strong> e <strong>Dyone Nunes</strong> — sempre curtimos criar coisas novas e resolver problemas através da tecnologia. Quando surgiu o trabalho de IHC, enxergamos ali uma oportunidade de desenvolver algo que fosse além da teoria: queríamos criar uma aplicação real, usável, e com a nossa cara.
          </p>
          <p>
            Foi assim que nasceu o PizzaRoma: entre protótipos, discussões de design, testes de acessibilidade, melhorias de interface e muita pizza envolvida (literalmente).
          </p>
          <p>
            O resultado é uma interface de autoatendimento inspirada nos apps modernos de grandes redes, mas com identidade própria, cores vivas, estilo cartoon e foco total na experiência do usuário.
          </p>
        </section>

        <section className="sobre-mission">
          <h2>Nossa Missão</h2>
          <p>Construir uma plataforma de pedidos online que seja:</p>
          <ul>
            <li>Acessível para todos os públicos</li>
            <li>Fácil de entender e de navegar</li>
            <li>Responsiva e moderna</li>
            <li>Agradável e divertida de usar</li>
          </ul>
          <p>
            Queremos entregar uma interface que funcione bem em qualquer dispositivo — e que qualquer pessoa consiga usar sem esforço.
          </p>
        </section>

        <section className="sobre-values">
          <h2>Nossos Valores</h2>
          <ul>
            <li><strong>Acessibilidade</strong> – inclusão como prioridade, não como detalhe</li>
            <li><strong>Usabilidade</strong> – simplicidade acima de complexidade</li>
            <li><strong>Inovação</strong> – trazer ideias novas, mesmo em um projeto acadêmico</li>
            <li><strong>Qualidade</strong> – código, design e experiência sempre bem cuidados</li>
            <li><strong>Parceria</strong> – projeto feito em dupla, com colaboração real</li>
          </ul>
        </section>

        <section className="sobre-contact">
          <h2>Entre em Contato</h2>
          <p>
            Tem alguma ideia, sugestão ou crítica?<br />
            Fala com a gente!
          </p>
          <div className="sobre-contact-links">
            <a href="https://wa.me/5527999354366" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-icon">📞</span>
              WhatsApp
            </a>
            <a href="https://instagram.com/cobain.derek" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-icon">📸</span>
              Instagram
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Sobre;

