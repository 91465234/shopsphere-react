import "./Header.css";
import { NavLink, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`header ${isHome ? "" : "header-inner"}`}>
      <div className="header-container">
        <NavLink to="/" className="logo">
          Shop<span>Sphere</span>
        </NavLink>

        <nav className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/cart" onClick={() => setMenuOpen(false)}>
            Cart (0)
          </NavLink>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Header;
