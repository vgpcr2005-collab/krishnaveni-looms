import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI, paymentAPI, productsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import '../styles/cart.css';

export const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, token } = useAuth();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [token]);

  const fetchCart = async () => {
    try {
      const { data } = await cartAPI.get();
      setCartItems(data.cart);

      // Fetch product details for all items
      for (const item of data.cart) {
        const { data: productData } = await productsAPI.getById(item.productId);
        setProducts(prev => ({ ...prev, [item.productId]: productData }));
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await cartAPI.remove(productId);
      setCartItems(cartItems.filter(item => item.productId !== productId));
    } catch (error) {
      alert('Error removing item from cart');
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products[item.productId];
      const price = product?.discountPrice || product?.price || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  if (loading) return <div className="loading">Loading cart...</div>;

  const total = calculateTotal();

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <button onClick={() => navigate('/products')}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => {
                const product = products[item.productId];
                if (!product) return null;

                const price = product.discountPrice || product.price;
                const itemTotal = price * item.quantity;

                return (
                  <div key={item.productId} className="cart-item">
                    <img src={product.mainImage || product.images?.[0]} alt={product.name} />
                    <div className="item-details">
                      <h3>{product.name}</h3>
                      <p className="item-code">{product.code}</p>
                      <p className="item-price">₹{price} x {item.quantity}</p>
                    </div>
                    <div className="item-total">₹{itemTotal}</div>
                    <button 
                      className="remove-btn"
                      onClick={() => handleRemove(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span>₹0</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{total}</span>
              </div>
              <button 
                className="checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
