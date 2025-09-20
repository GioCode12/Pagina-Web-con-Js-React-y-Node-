import React, { useState } from 'react';
import './styles.css';
import HappyBurger1 from './Imagenes/HappyBurguer1.jpg';
import HappyBurger2 from './Imagenes/HappyBurguer2.jpg';
import HappyBurger3 from './Imagenes/HappyBurguer3.jpg';
import Salad from './Imagenes/HappySalad.png';
import Nuggets from './Imagenes/HappyNuggets.png';
import cocaCola from './Imagenes/Coca cola.jpg';
import pepsi from './Imagenes/Pepsi.jpg';
import fanta from './Imagenes/Fanta.jpg';
import sprite from './Imagenes/Sprite.jpg';
import logo from './Imagenes/logoHappyMeal.png';

function Menu() {
  const [hoveredInicio, setHoveredInicio] = useState(false);
  const [hoveredCompras, setHoveredCompras] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const menuItems = [
    {
      image: HappyBurger1,
      name: 'Happy Burger',
      price: '$65.00',
      description: 'Carne de res, queso, lechuga, tomate, cebolla y salsa especial.',
      extras: 'Acompañada de papas fritas crujientes sazonadas con paprika y ajo en polvo.',
    },
    {
      image: HappyBurger2,
      name: 'Happy Chicken',
      price: '$70.00',
      description: 'Pechuga de pollo, queso, lechuga, tomate, cebolla y mayonesa.',
      extras: 'Acompañada de papas fritas doradas con queso parmesano y cebolla caramelizada.',
    },
    {
      image: HappyBurger3,
      name: 'Happy Veggie',
      price: '$80.00',
      description: 'Lentejas, queso, lechuga, tomate, cebolla y salsa de yogurt.',
      extras: 'Acompañada de papas fritas vegetarianas con salsa de yogurt y hierbas frescas.',
    },
    {
      image: Salad,
      name: 'Happy Salad',
      price: '$50.00',
      description: 'Lechuga, tomate, zanahoria, pepino y aderezo de la casa.',
      extras: '',
    },
    {
      image: Nuggets,
      name: 'Happy Nuggets',
      price: '$55.00',
      description: 'Nuggets de pollo acompañados de salsa barbacoa.',
      extras: '',
    },
  ];

  const beverageItems = [
    {
      image: cocaCola,
      name: 'Coca-Cola',
      price: '$20.00',
    },
    {
      image: pepsi,
      name: 'Pepsi',
      price: '$18.00',
    },
    {
      image: fanta,
      name: 'Fanta',
      price: '$18.00',
    },
    {
      image: sprite,
      name: 'Sprite',
      price: '$18.00',
    },
  ];

  const openModal = (item) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <div className="container">
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={logo} alt="HappyMeal Logo" className="logo" />
        </div>
        <div className="navbar-menu">
          <ul className="nav-list">
            <li>
              <a
                href="/"
                className={`nav-link ${hoveredInicio ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredInicio(true)}
                onMouseLeave={() => setHoveredInicio(false)}
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="/compras"
                className={`nav-link ${hoveredCompras ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredCompras(true)}
                onMouseLeave={() => setHoveredCompras(false)}
              >
                Ordena en Linea
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <center>
        <h1>Menú</h1>
      </center>

      <div className="section-title-menu">Comida</div>
      <div className="menu-section">
        {menuItems.map((item, index) => (
          <div className="menu-item" key={index} onClick={() => openModal(item)}>
            <img src={item.image} className="menu-image" alt={item.name} />
            <h3>{item.name}: {item.price}</h3>
            <p>{item.description}</p>
            <p>{item.extras}</p>
          </div>
        ))}
      </div>

      <div className="section-title-menu">Bebidas</div>
      <div className="menu-section">
        {beverageItems.map((item, index) => (
          <div className="menu-item" key={index}>
            <img src={item.image} className="menu-image" alt={item.name} />
            <h4>{item.name}: {item.price}</h4>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedItem.name}</h2>
            <img src={selectedItem.image} className="main-image" alt={selectedItem.name} />
            <p>{selectedItem.description}</p>
            <p>{selectedItem.extras}</p>
            <button className="close-btn" onClick={closeModal}>Cerrar</button>
          </div>
        </div>
      )}

      <footer className="footer">
        <p><cite>Derechos reservados, CETI</cite></p>
      </footer>
    </div>
  );
}

export default Menu;