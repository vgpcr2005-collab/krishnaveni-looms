import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/api';
import '../styles/auth.css';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [lastError, setLastError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const watermark = process.env.PUBLIC_URL + '/publicimages/banner.png.jpeg';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await authAPI.login({ email, password });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      console.error('Login error', err);
      setLastError(err);
      const message = err.response?.data?.message || err.message || 'Login failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await authAPI.login({ email: 'demo@example.com', password: 'demo123' });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      console.error('Demo login error', err);
      setLastError(err);
      setError(err.response?.data?.message || err.message || 'Demo login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <img src={watermark} alt="watermark" className="auth-watermark" />
      <div className="auth-box">
        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to continue your saree journey with Krishnaveni Looms.</p>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <button type="button" className="demo-btn" onClick={handleDemoLogin}>
            Demo Login
          </button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
        {lastError && (
          <details className="auth-debug">
            <summary>Show debug info</summary>
            <pre>{JSON.stringify(lastError?.response?.data || lastError, null, 2)}</pre>
          </details>
        )}
      </div>
    </div>
  );
};

export const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    firstName: '',
    lastName: ''
  });
  const [error, setError] = useState('');
  const [lastError, setLastError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const watermark = process.env.PUBLIC_URL + '/publicimages/banner.png.jpeg';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await authAPI.register(formData);
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      console.error('Registration error', err);
      setLastError(err);
      const message = err.response?.data?.message || err.message || 'Registration failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <img src={watermark} alt="watermark" className="auth-watermark" />
      <div className="auth-box">
        <h2>Create Your Account</h2>
        <p className="subtitle">Join the collection and enjoy curated sarees, offers, and seamless checkout.</p>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
          <button type="button" className="demo-btn" onClick={async () => {
            setLoading(true);
            setError('');
            try {
              const { data } = await authAPI.register({
                email: 'demo@example.com',
                phone: '0000000000',
                password: 'demo123',
                firstName: 'Demo',
                lastName: 'User'
              });
              login(data.user, data.token);
              navigate('/');
            } catch (err) {
              console.error('Demo register error', err);
              setLastError(err);
              setError(err.response?.data?.message || err.message || 'Demo register failed');
            } finally {
              setLoading(false);
            }
          }}>
            Demo Register
          </button>
        </form>
        <p>Already have an account? <Link to="/login">Login here</Link></p>
        {lastError && (
          <details className="auth-debug">
            <summary>Show debug info</summary>
            <pre>{JSON.stringify(lastError?.response?.data || lastError, null, 2)}</pre>
          </details>
        )}
      </div>
    </div>
  );
};
