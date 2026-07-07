import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Krishnaveni Looms</h3>
          <p>Heritage in every drape. Celebrating the timeless art of traditional Indian sarees with modern elegance.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Collections</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li><a href="#shipping">Shipping Info</a></li>
            <li><a href="#returns">Returns & Exchanges</a></li>
            <li><a href="#faq">FAQs</a></li>
            <li><a href="#policy">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>📧 info@krishnavenilooms.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Bengaluru, India</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#facebook" className="social-icon">f</a>
            <a href="#instagram" className="social-icon">📷</a>
            <a href="#twitter" className="social-icon">𝕏</a>
            <a href="#pinterest" className="social-icon">📌</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Krishnaveni Looms. All rights reserved.</p>
        <div className="payment-methods">
          <span>We Accept:</span>
          💳 💰 🏦 📱
        </div>
      </div>
    </footer>
  );
};

export default Footer;
