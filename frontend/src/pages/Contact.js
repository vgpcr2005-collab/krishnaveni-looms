import React from 'react';
import '../styles/contact.css';

export const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1>Contact Us</h1>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Get in Touch</h2>

            <div className="info-item">
              <h3>📞 Phone</h3>
              <p>+91 7093491954</p>
            </div>

            <div className="info-item">
              <h3>💬 WhatsApp</h3>
              <p>+91 7093491954</p>
              <a href="https://wa.me/7093491954" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>

            <div className="info-item">
              <h3>📧 Email</h3>
              <p>vgpcr2005@gmail.com</p>
            </div>

            <div className="info-item">
              <h3>📍 Address</h3>
              <p>
                Krishnaveni Looms<br/>
                Textile Market<br/>
                hyderabad,telangana - 500038<br/>
                India
              </p>
            </div>

            

            <div className="social-links">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
                <a href="#">Pinterest</a>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <h2>Send us a Message</h2>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="tel" placeholder="Your Phone" />
              <textarea placeholder="Your Message" rows="6" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default Contact;
