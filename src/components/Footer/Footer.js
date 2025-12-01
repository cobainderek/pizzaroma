import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <h6>Quem somos</h6>
          <Link to="/sobre">Sobre</Link>
        </div>

        <div className="footer-col">
          <h6>Atendimento ao cliente</h6>
          <Link to="/contato">Contato</Link>
          <a href="https://wa.me/5527999354366" target="_blank" rel="noopener noreferrer">Fale conosco (WhatsApp)</a>
        </div>

        <div className="footer-col">
          <h6>Conecte-se com o PizzaRoma</h6>
          <a href="https://instagram.com/cobain.derek" target="_blank" rel="noopener noreferrer" className="footer-social">
            <span className="footer-social-icon">📸</span>
            <span>@cobain.derek</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>PizzaRoma — Desenvolvido por Derek Cobain. Todos os direitos reservados.</p>
        <p className="footer-disclaimer">
          Os produtos exibidos são fictícios. Sistema criado para fins educacionais.
        </p>
        <p className="accessibility-note">
          Acessibilidade: Este site utiliza VLibras para tradução em Libras.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

