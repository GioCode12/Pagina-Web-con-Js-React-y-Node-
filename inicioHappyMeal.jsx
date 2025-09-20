import React, { useState } from 'react';
import './styles.css';
import logo from './Imagenes/logoHappyMeal.png'; // Importar el logo
import Carousel from './Carousel'; // Importar el carrusel

const Navbar = ({ hovered, handleMouseEnter, handleMouseLeave }) => (
  <nav className="navbar">
    <div className="navbar-logo">
      <img src={logo} alt="HappyMeal Logo" className="logo" />
    </div>
    <div className="navbar-menu">
      <a
        href="/menu"
        className={`nav-link ${hovered === 'menu' ? 'hovered' : ''}`}
        onMouseEnter={() => handleMouseEnter('menu')}
        onMouseLeave={handleMouseLeave}
      >
        Menú
      </a>
      <a
        href="/compras"
        className={`nav-link ${hovered === 'compras' ? 'hovered' : ''}`}
        onMouseEnter={() => handleMouseEnter('compras')}
        onMouseLeave={handleMouseLeave}
      >
        Ordena en Línea
      </a>
    </div>
  </nav>
);

const Footer = () => (
  <footer className="footer">
    <p><cite>Derechos reservados, CETI</cite></p>
  </footer>
);

const InicioHappyMeal = () => {
  const [hovered, setHovered] = useState('');

  const handleMouseEnter = (item) => setHovered(item);
  const handleMouseLeave = () => setHovered('');

  return (
    <div className="container">
      <Navbar hovered={hovered} handleMouseEnter={handleMouseEnter} handleMouseLeave={handleMouseLeave} />
      <div className="content">
        <h2 className="title">Bienvenidos a Happy Meal</h2>
        <p>¡Disfruta de nuestras deliciosas hamburguesas, papas fritas y refrescos!</p>
        <p>Estamos comprometidos con ofrecerte la mejor experiencia gastronómica.</p>
        <p>¡Ven y comparte momentos felices con nosotros!</p>
        <div className="carousel-container">
          <Carousel />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default InicioHappyMeal;