import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Splash from './pages/Splash/Splash';
import Home from './pages/Home/Home';
import Cardapio from './pages/Cardapio/Cardapio';
import Sobre from './pages/Sobre/Sobre';
import Contato from './pages/Contato/Contato';
import Checkout from './pages/Checkout/Checkout';
import VLibras from './components/VLibras/VLibras';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <ScrollToTop />
        <VLibras />
        <Header />
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/home" element={<Home />} />
          <Route path="/cardapio" element={<Cardapio />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
