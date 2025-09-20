import React, { useState } from 'react';
import { collection, doc, getDoc, updateDoc, addDoc, Timestamp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { useNavigate } from 'react-router-dom';
import './styles.css';
import logo from './Imagenes/logoHappyMeal.png'; // Importar el logo
import restaurantIcon from './Imagenes/restaurant.png'; // Importar icono de restaurante
import takeoutIcon from './Imagenes/takeaway.png'; // Importar icono de llevar
import addFoodIcon from './Imagenes/food.png'; // Importar icono de añadir comida
import addDrinkIcon from './Imagenes/drink.png'; // Importar icono de añadir bebida
import cartIcon from './Imagenes/cart.png'; // Importar icono de carrito de compra
import { db, auth } from './firebase22110155'; // Importar configuración de Firebase

function Compra() {
  const [comida, setComida] = useState([{ tipo: '', cantidad: 1 }]);
  const [bebidas, setBebidas] = useState([{ tipo: '', cantidad: 1 }]);
  const [compraExitosa, setCompraExitosa] = useState(false);
  const [ticketNumber, setTicketNumber] = useState(null);
  const [hovered, setHovered] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [orderType, setOrderType] = useState(''); // Nuevo estado para el tipo de orden

  const navigate = useNavigate();

  const handleComidaChange = (index, field, value) => {
    const newComida = [...comida];
    newComida[index][field] = field === 'cantidad' ? parseInt(value, 10) : value;
    setComida(newComida);
  };

  const addComida = () => {
    setComida([...comida, { tipo: '', cantidad: 1 }]);
  };

  const handleBebidaChange = (index, field, value) => {
    const newBebidas = [...bebidas];
    newBebidas[index][field] = field === 'cantidad' ? parseInt(value, 10) : value;
    setBebidas(newBebidas);
  };

  const addBebida = () => {
    setBebidas([...bebidas, { tipo: '', cantidad: 1 }]);
  };

  const handleCompra = async () => {
    if (!orderType) {
      alert("Por favor, selecciona si es para llevar o para consumir aquí.");
      return;
    }

    const hasComida = comida.some(c => c.tipo !== '');
    const hasBebida = bebidas.some(b => b.tipo !== '');

    if (!hasComida && !hasBebida) {
      alert("Selecciona al menos una comida o una bebida.");
      return;
    }

    try {
      const ticketDocRef = doc(db, "HappyBurger", "TicketCounter");
      const ticketDocSnap = await getDoc(ticketDocRef);

      if (ticketDocSnap.exists()) {
        const currentTicketNumber = ticketDocSnap.data().currentTicket;
        const newTicketNumber = currentTicketNumber + 1;

        await updateDoc(ticketDocRef, {
          currentTicket: newTicketNumber
        });

        const HappyburgerCollection = collection(db, "HappyBurger");
        const docRef = await addDoc(HappyburgerCollection, {
          ticket: {
            comida,
            bebidas,
            orderType, // Agregar el tipo de orden
            ticketNumber: newTicketNumber
          },
          fecha: Timestamp.now()
        });

        console.log("Documento creado con ID:", docRef.id);
        setTicketNumber(newTicketNumber);
        setCompraExitosa(true);
      } else {
        console.error("Documento de contador de tickets no encontrado.");
      }
    } catch (error) {
      console.error("Error al agregar el documento:", error);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      await setPersistence(auth, browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email, password);
      setShowLogin(false);
      setSuccessMessage('Sesión iniciada correctamente.');
      setTimeout(() => {
        setSuccessMessage('');
      }, 2000);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setShowRegister(false);
      setSuccessMessage('Registro exitoso.');
      setTimeout(() => {
        setSuccessMessage('');
      }, 2000);
    } catch (error) {
      setError(error.message);
    }
  };

  const handleMouseEnter = (item) => {
    setHovered(item);
  };

  const handleMouseLeave = () => {
    setHovered('');
  };

  const selectOrderType = (type) => {
    setOrderType(type);
  };

  return (
    <div className="container">
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={logo} alt="HappyMeal Logo" className="logo" />
        </div>
        <div className="navbar-menu">
          <a
            href="/"
            className={`nav-link ${hovered === 'inicio' ? 'hovered' : ''}`}
            onMouseEnter={() => handleMouseEnter('inicio')}
            onMouseLeave={handleMouseLeave}
          >
            Inicio
          </a>
          <a
            href="/menu"
            className={`nav-link ${hovered === 'menu' ? 'hovered' : ''}`}
            onMouseEnter={() => handleMouseEnter('menu')}
            onMouseLeave={handleMouseLeave}
          >
            Menú
          </a>
          <a
            href="#login"
            className={`nav-link ${hovered === 'login' ? 'hovered' : ''}`}
            onMouseEnter={() => handleMouseEnter('login')}
            onMouseLeave={handleMouseLeave}
            onClick={() => { setShowLogin(true); setShowRegister(false); }}
          >
            Iniciar Sesión
          </a>
        </div>
      </nav>
      <h1 className="title">Compra tu Happy Meal</h1>

      <div className="form-section">
        <h2>¿Qué le gustaría?</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button 
            onClick={() => selectOrderType('Para comer en restaurante')} 
            className={`option-btn ${orderType === 'Para comer en restaurante' ? 'selected' : ''}`}
          >
            <img src={restaurantIcon} alt="Para comer en restaurante" />
            Para comer en restaurante
          </button>
          <button 
            onClick={() => selectOrderType('Recoger en Tienda')} 
            className={`option-btn ${orderType === 'Recoger en Tienda' ? 'selected' : ''}`}
          >
            <img src={takeoutIcon} alt="Recoger en Tienda" />
            Recoger en Tienda
          </button>
        </div>
      </div>

      <div className="form-section">
        <h2>Comida</h2>
        {comida.map((item, index) => (
          <div key={index} className="form-group">
            <select value={item.tipo} onChange={(e) => handleComidaChange(index, 'tipo', e.target.value)}>
              <option value="">Selecciona un producto</option>
              <option value="Happy Burger">Happy Burger</option>
              <option value="Happy Chicken">Happy Chicken</option>
              <option value="Happy Veggie">Happy Veggie</option>
              <option value="HappySalad">Ensalada</option>
              <option value="HappyNuggets">Nuggets</option>
            </select>
            <input
              type="number"
              min="1"
              value={item.cantidad}
              onChange={(e) => handleComidaChange(index, 'cantidad', e.target.value)}
              className="input-number"
            />
          </div>
        ))}
        <button onClick={addComida} className="btn">
          <img src={addFoodIcon} alt="Añadir Comida" className="icon" /> Añadir Comida
        </button>
      </div>

      <div className="form-section">
        <h2>Bebidas</h2>
        {bebidas.map((bebida, index) => (
          <div key={index} className="form-group">
            <select value={bebida.tipo} onChange={(e) => handleBebidaChange(index, 'tipo', e.target.value)}>
              <option value="">Selecciona un producto</option>
              <option value="Coca Cola">Coca Cola</option>
              <option value="Pepsi">Pepsi</option>
              <option value="Fanta">Fanta</option>
              <option value="Sprite">Sprite</option>
            </select>
            <input
              type="number"
              min="1"
              value={bebida.cantidad}
              onChange={(e) => handleBebidaChange(index, 'cantidad', e.target.value)}
              className="input-number"
            />
          </div>
        ))}
        <button onClick={addBebida} className="btn">
          <img src={addDrinkIcon} alt="Añadir Bebida" className="icon" /> Añadir Bebida
        </button>
      </div>

      <div className="form-section" style={{ display: 'flex', justifyContent: 'center', marginBottom: '70px' }}>
        {compraExitosa && <p className="success-message">¡Compra realizada con éxito! Número de ticket: {ticketNumber}</p>}
        <button 
          onClick={handleCompra} 
          className="btn-compra" 
          disabled={comida.every(c => c.tipo === '') && bebidas.every(b => b.tipo === '')}
        >
          <img src={cartIcon} alt="Comprar" className="icon" /> Comprar
        </button>
      </div>

      {showLogin && (
        <div className="modal">
          <form onSubmit={handleLogin} className="modal-content">
            <h2>Iniciar sesión</h2>
            <label>
              Email:
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
              />
            </label>
            <label>
              Contraseña:
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </label>
            <div className="btn-group">
              <button type="submit" className="btn btn-primary">Iniciar sesión</button>
              <button 
                type="button" 
                onClick={() => { setShowRegister(true); setShowLogin(false); }} 
                className="btn btn-secondary"
              >
                Registrarse
              </button>
              <button 
                type="button" 
                onClick={() => setShowLogin(false)} 
                className="btn btn-danger"
              >
                Cerrar
              </button>
            </div>
            {error && <p className="error-message">{error}</p>}
          </form>
        </div>
      )}
      {showRegister && (
        <div className="modal">
          <form onSubmit={handleRegister} className="modal-content">
            <h2>Crear cuenta</h2>
            <label>
              Email:
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
              />
            </label>
            <label>
              Contraseña:
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </label>
            <div className="btn-group">
              <button type="submit" className="btn btn-primary">Crear cuenta</button>
              <button type="button" onClick={() => setShowRegister(false)} className="btn btn-danger">Cerrar</button>
            </div>
            {error && <p className="error-message">{error}</p>}
          </form>
        </div>
      )}

      <footer className="footer">
        <p><cite>Derechos reservados, CETI</cite></p>
      </footer>
    </div>
  );
}

export default Compra;