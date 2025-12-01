import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const isSplashScreen = location.pathname === '/';

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to={isSplashScreen ? "/" : "/home"}>
            <h1>🍕 PizzaRoma</h1>
          </Link>
        </div>
        {!isSplashScreen && (
          <nav className="nav">
            <Link 
              to="/home" 
              className={`nav-link ${location.pathname === '/home' ? 'active' : ''}`}
            >
              Início
            </Link>
            <Link 
              to="/cardapio" 
              className={`nav-link ${location.pathname === '/cardapio' ? 'active' : ''}`}
            >
              Cardápio
            </Link>
            <Link 
              to="/sobre" 
              className={`nav-link ${location.pathname === '/sobre' ? 'active' : ''}`}
            >
              Sobre
            </Link>
            <Link 
              to="/contato" 
              className={`nav-link ${location.pathname === '/contato' ? 'active' : ''}`}
            >
              Contato
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;

