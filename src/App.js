import React from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import VLibras from './components/VLibras/VLibras';
import './App.css';

function App() {
  return (
    <div className="App">
      <VLibras />
      <Header />
      <Home />
      <Footer />
    </div>
  );
}

export default App;
