import "./Header.css";
import { NavLink, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className={`header ${isHome ? "" : "header-inner"}`}>
      <div className="header-container">

        <NavLink to="/" className="logo">
          Shop<span>Sphere</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart">Cart (0)</NavLink>
        </nav>

      </div>
    </header>
  );
};

export default Header;