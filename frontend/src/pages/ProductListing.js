import React, { useState, useEffect } from 'react';
import { productsAPI } from '../api/api';
import ProductCard from '../components/ProductCard';
import '../styles/products.css';

export const ProductListing = () => {
  const [products, setProducts] = useState([
  {
    id: 1,
    name: "Kalyani's cotton saree",
    price: 999,
    image: "/images/saree1.png"
  },

  {
    id: 2,
    name: "Kalyani's cotton saree",
    price: 99,
    image: "/images/saree2.png"
  },

  {
    id: 3,
    name: "Lata Gadwal Paithani",
    price: 999,
    image: "/images/saree3.png"
  }
]);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    color: '',
    fabric: '',
    search: ''
  });
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchProducts();
  }, [filters, page]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await productsAPI.getAll({
        ...filters,
        page,
        limit: 12
      });
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
    setPage(1);
  };

  const categories = ['Silk', 'Cotton', 'Pattu', 'Fancy', 'Bridal', 'Daily Wear', 'Festival'];
  const fabrics = ['Pure Silk', 'Cotton', 'Silk Cotton', 'Georgette', 'Chiffon'];

  return (
    <div className="products-page">
      <h1>Saree Collections</h1>

      <div className="products-container">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>Search</label>
            <input
              type="text"
              name="search"
              placeholder="Search sarees..."
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select name="category" value={filters.category} onChange={handleFilterChange}>
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Price Range</label>
            <input
              type="number"
              name="minPrice"
              placeholder="Min Price"
              value={filters.minPrice}
              onChange={handleFilterChange}
            />
            <input
              type="number"
              name="maxPrice"
              placeholder="Max Price"
              value={filters.maxPrice}
              onChange={handleFilterChange}
            />
          </div>

          <div className="filter-group">
            <label>Fabric</label>
            <select name="fabric" value={filters.fabric} onChange={handleFilterChange}>
              <option value="">All Fabrics</option>
              {fabrics.map(fab => (
                <option key={fab} value={fab}>{fab}</option>
              ))}
            </select>
          </div>

          <button onClick={() => setFilters({
            category: '', minPrice: '', maxPrice: '', color: '', fabric: '', search: ''
          })}>
            Reset Filters
          </button>
        </aside>

        {/* Products Grid */}
        <main className="products-grid">
          {loading ? (
            <div className="loading">Loading products...</div>
          ) : products.length > 0 ? (
            products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div className="no-products">No products found</div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListing;
