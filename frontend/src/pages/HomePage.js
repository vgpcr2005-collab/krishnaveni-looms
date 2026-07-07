import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsAPI, cartAPI } from '../api/api';
import ProductCard from '../components/ProductCard';
import '../styles/home.css';


export const HomePage = () => {
  const [latestSarees, setLatestSarees] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [latestRes, bestRes] = await Promise.all([
          productsAPI.getLatest(),
          productsAPI.getBestSellers()
        ]);
        setLatestSarees(latestRes.data);
        setBestSellers(bestRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

return (
  <div className="home-page">
      
      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          {(() => {
            const cats = ['Silk Sarees', 'Cotton Sarees', 'Pattu Sarees', 'Fancy Sarees', 'Bridal Sarees', 'Daily Wear', 'Festival'];
            const imgs = [
              process.env.PUBLIC_URL + '/images/saree1.png.jpeg',
              process.env.PUBLIC_URL + '/images/saree2.png.jpeg',
              process.env.PUBLIC_URL + '/images/saree3.png.jpeg'
            ];

            return cats.map((cat, idx) => (
              <div 
                key={cat} 
                className="category-card"
                onClick={() => navigate(`/products?category=${cat}`)}
              >
                <div 
                  className="category-image"
                  style={{ backgroundImage: `url(${imgs[idx % imgs.length]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
                <h3>{cat}</h3>
              </div>
            ));
          })()}
      </div>
      </section>

      {/* Latest Arrivals */}
      <section className="section">
        <h2>Latest Arrivals</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="products-grid">
            {latestSarees.slice(0, 8).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Best Sellers */}
      <section className="section">
        <h2>Best Sellers</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="products-grid">
            {bestSellers.slice(0, 8).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Special Offers */}
      <section className="offers-section">
        <h2>Special Offers</h2>
        <div className="offers-grid">
          <div className="offer-card">
            <h3>Flat 20% Off</h3>
            <p>On Silk Sarees</p>
          </div>
          <div className="offer-card">
            <h3>Free Shipping</h3>
            <p>On Orders Above ₹5000</p>
          </div>
          <div className="offer-card">
            <h3>Exclusive Designs</h3>
            <p>New Collections Daily</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Get exclusive offers and latest collections delivered to your inbox</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
