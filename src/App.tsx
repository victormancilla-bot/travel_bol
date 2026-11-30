import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Destino from "./pages/Destino";
import Promociones from "./pages/Promociones";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <nav className="site-nav" aria-label="Navegación principal">
          <NavLink to="/" end className="brand">
            TravelBol
          </NavLink>
          <div className="nav-links">
            <NavLink to="/" end>
              Inicio
            </NavLink>
            <NavLink to="/destino">
              Salar de Uyuni
            </NavLink>
            <NavLink to="/promociones">
              Promociones
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destino" element={<Destino />} />
          <Route path="/promociones" element={<Promociones />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>© 2026 TravelBol — Agencia de Turismo en Bolivia</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;