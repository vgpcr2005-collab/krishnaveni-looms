import React from 'react';
import axios from 'axios';
import '../styles/admin.css';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    price: '',
    category: 'Silk',
    fabric: '',
    color: [],
    stock: '',
    images: []
  });
  const [adminSecret, setAdminSecret] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  const handleLogin = () => {
    setAuthenticated(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = async () => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/admin/products/add',
        formData,
        {
          headers: { 'x-admin-secret': adminSecret }
        }
      );
      alert('Product added successfully!');
      setFormData({
        code: '', name: '', description: '', price: '',
        category: 'Silk', fabric: '', color: [], stock: '', images: []
      });
    } catch (error) {
      alert('Error adding product: ' + error.message);
    }
  };

  if (!authenticated) {
    return (
      <div className="admin-login">
        <h1>Admin Panel Login</h1>
        <input
          type="password"
          placeholder="Admin Secret"
          value={adminSecret}
          onChange={(e) => setAdminSecret(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h1>Krishnaveni Looms - Admin Panel</h1>

      <div className="admin-sections">
        {/* Add Product Section */}
        <section className="admin-section">
          <h2>Add New Saree</h2>
          <form className="product-form">
            <input
              type="text"
              name="code"
              placeholder="Product Code"
              value={formData.code}
              onChange={handleFormChange}
            />
            <input
              type="text"
              name="name"
              placeholder="Saree Name"
              value={formData.name}
              onChange={handleFormChange}
            />
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleFormChange}
            />
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleFormChange}
            />
            <select name="category" value={formData.category} onChange={handleFormChange}>
              <option>Silk</option>
              <option>Cotton</option>
              <option>Pattu</option>
              <option>Fancy</option>
              <option>Bridal</option>
              <option>Daily Wear</option>
              <option>Festival</option>
            </select>
            <input
              type="text"
              name="fabric"
              placeholder="Fabric Type"
              value={formData.fabric}
              onChange={handleFormChange}
            />
            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleFormChange}
            />
            <button type="button" onClick={handleAddProduct}>Add Product</button>
          </form>
        </section>

        {/* Products List Section */}
        <section className="admin-section">
          <h2>Manage Products</h2>
          <p>Product management interface - list, edit, delete products</p>
        </section>

        {/* Orders Section */}
        <section className="admin-section">
          <h2>Manage Orders</h2>
          <p>Order management interface - view, update order status, tracking</p>
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
