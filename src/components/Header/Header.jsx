import "./Header.css";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header className="header">
        <NavLink to='/' className='logo'>Shopsphere</NavLink>
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/cart">Cart(0)</NavLink>
        </nav>
      </header>
    </>
  );
};

export default Header;
