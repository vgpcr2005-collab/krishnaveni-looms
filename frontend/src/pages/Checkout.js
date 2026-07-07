import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { cartAPI, paymentAPI, productsAPI, ordersAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import StripePayment from '../components/StripePayment';
import '../styles/checkout.css';

export const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState({});
  const [deliveryAddress, setDeliveryAddress] = useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { token } = useAuth();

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

      for (const item of data.cart) {
        const { data: productData } = await productsAPI.getById(item.productId);
        setProducts(prev => ({ ...prev, [item.productId]: productData }));
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products[item.productId];
      const price = product?.discountPrice || product?.price || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setDeliveryAddress(prev => ({ ...prev, [name]: value }));
  };

  const handleStripePayment = async (paymentMethod) => {
    setLoading(true);
    try {
      const total = calculateTotal();
      
      const { data } = await paymentAPI.processStripePayment({
        amount: total,
        paymentMethodId: paymentMethod.id,
        items: cartItems,
        deliveryAddress
      });

      if (data.success) {
        await cartAPI.clear();
        navigate('/order-success', { state: { orderId: data.orderId } });
      } else {
        alert('Payment failed: ' + (data.message || 'Please try again.'));
      }
    } catch (error) {
      alert('Payment failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentError = (errorMessage) => {
    alert('Payment error: ' + errorMessage);
  };

  const handleCheckout = async () => {
    if (!deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.pincode) {
      alert('Please fill in all address fields');
      return;
    }

    setLoading(true);
    try {
      const total = calculateTotal();
      
      if (paymentMethod === 'razorpay') {
        // Create Razorpay order
        const { data } = await paymentAPI.createOrder({
          items: cartItems,
          totalPrice: total,
          deliveryAddress
        });

        // Initialize Razorpay
        const options = {
          key: process.env.REACT_APP_RAZORPAY_KEY,
          amount: total * 100,
          currency: 'INR',
          order_id: data.order.id,
          handler: async (response) => {
            await paymentAPI.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            await cartAPI.clear();
            navigate('/order-success');
          }
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      } else {
        // For COD or other payment methods
        alert(`Order placed with ${paymentMethod}. You will be contacted for payment.`);
        await cartAPI.clear();
        navigate('/order-success');
      }
    } catch (error) {
      alert('Checkout failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const total = calculateTotal();

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h1>Checkout</h1>

        <div className="checkout-content">
          {/* Delivery Address */}
          <div className="section">
            <h2>Delivery Address</h2>
            <form className="address-form">
              <input
                type="text"
                name="street"
                placeholder="Street Address"
                value={deliveryAddress.street}
                onChange={handleAddressChange}
                required
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={deliveryAddress.city}
                onChange={handleAddressChange}
                required
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={deliveryAddress.state}
                onChange={handleAddressChange}
              />
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={deliveryAddress.pincode}
                onChange={handleAddressChange}
                required
              />
            </form>
          </div>

          {/* Payment Method */}
          <div className="section">
            <h2>Payment Method</h2>
            <div className="payment-options">
              {['upi', 'stripe', 'netbanking', 'wallet', 'cod'].map(method => (
                <label key={method} className="payment-option">
                  <input
                    type="radio"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>{method === 'stripe' ? 'Credit/Debit Card (Stripe)' : method.toUpperCase()}</span>
                </label>
              ))}
            </div>

            {paymentMethod === 'stripe' && (
              <div className="stripe-payment-section">
                <StripePayment 
                  amount={total}
                  onPaymentSuccess={handleStripePayment}
                  onPaymentError={handlePaymentError}
                />
              </div>
            )}
          </div>

          {/* Coupon */}
          <div className="section">
            <h2>Coupon Code</h2>
            <div className="coupon-input">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button>Apply</button>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-items">
            {cartItems.map(item => {
              const product = products[item.productId];
              if (!product) return null;
              const price = product.discountPrice || product.price;
              return (
                <div key={item.productId} className="summary-item">
                  <span>{product.name} x {item.quantity}</span>
                  <span>₹{price * item.quantity}</span>
                </div>
              );
            })}
          </div>

          <div className="summary-total">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>₹{total}</span>
            </div>
            <div className="total-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="total-row final">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button 
            className="checkout-btn"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Complete Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
