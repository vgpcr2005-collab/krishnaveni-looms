import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img 
            src="/publicimages/banner.png.jpeg" 
            alt="Krishnaveni Looms" 
            className="navbar-logo-image"
          />
        </Link>

        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Collections</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-icon">🛒 Cart</Link>
          
          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.firstName}</span>
              <Link to="/orders">My Orders</Link>
              <button onClick={logout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/register" className="register-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
