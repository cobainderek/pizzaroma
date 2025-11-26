import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🍕 PizzaRoma</h1>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link">Início</a>
          <a href="#menu" className="nav-link">Cardápio</a>
          <a href="#sobre" className="nav-link">Sobre</a>
          <a href="#contato" className="nav-link">Contato</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;

