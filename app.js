import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import InicioHappyMeal from './inicioHappyMeal'; // Importa el nuevo componente
import Menu from './menu'; // Importa el nuevo componente
import Compra from './compras'; // Importa el nuevo componente


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<InicioHappyMeal />} />
          <Route path="/menu" element={<Menu />} /> 
          <Route path="/compras" element={<Compra />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;