import React, { useContext, useState } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const [menu, setMenu] = useState([
    { id: 1, content: "Shop", link: "/" },
    { id: 2, content: "Men", link: "/men" },
    { id: 3, content: "Women", link: "/women" },
    { id: 4, content: "Kid", link: "/kid" }
  ]);
  
  const [Hrtag, setHrtag] = useState(1); // Default to first item
  const [menuOpen, setMenuOpen] = useState(false); // Toggle for mobile
  const { getTotalCartItems } = useContext(ShopContext);

  const updateNav = (id) => {
    setHrtag(id);
    setMenuOpen(false); // Close menu on selection (mobile)
  };

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={logo} alt="logo" />
        <p>SHOPPER</p>
      </div>

      {/* Hamburger Icon */}
      <div className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <div className={menuOpen ? "bar open" : "bar"}></div>
        <div className={menuOpen ? "bar open" : "bar"}></div>
        <div className={menuOpen ? "bar open" : "bar"}></div>
      </div>

      <ul className={`nav-menu ${menuOpen ? 'nav-menu-visible' : ''}`}>
        {menu.map((num) => (
          <li key={num.id} onClick={() => updateNav(num.id)}>
            <Link style={{ textDecoration: 'none', color: 'inherit' }} to={num.link}>
              {num.content}
            </Link>
            {Hrtag === num.id ? <hr /> : <div className="hr-placeholder" />}
          </li>
        ))}
      </ul>

      <div className='nav-login-cart'>
        <Link to="/login"><button>Login</button></Link>
        <div className="nav-cart-wrapper">
          <Link to='/cart'><img src={cart_icon} alt="cart" /></Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;