import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/productCard.css';

const ProductCard = ({ product }) => {
  const discountedPrice = product.discountPrice || product.price;
  const discount = product.discount || 0;

  return (
    <Link to={`/product/${product._id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-image-wrapper">
          <img
            src={product.image || (process.env.PUBLIC_URL + '/images/saree1.png.jpeg')}
            alt={product.name}
            className="product-image"
            loading="lazy"
            onError={(e) => {
              // If the product image URL is broken, fall back to local placeholder
              console.warn('Product image failed to load, falling back:', e.target.src);
              e.target.onerror = null;
              e.target.src = process.env.PUBLIC_URL + '/images/saree1.png.jpeg';
              e.target.style.objectFit = 'cover';
            }}
          />
          {discount > 0 && (
            <div className="discount-badge">{discount}% OFF</div>
          )}
          {product.stock === 0 && (
            <div className="out-of-stock">Out of Stock</div>
          )}
        </div>

        <div className="product-content">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-code">Code: {product.code}</p>
          <p className="product-category">{product.category}</p>
          
          <div className="product-price">
            <span className="current-price">₹{discountedPrice}</span>
            {discount > 0 && (
              <span className="original-price">₹{product.price}</span>
            )}
          </div>

          <div className="product-rating">
            <span className="stars">
              {'★'.repeat(Math.round(product.rating))}
              {'☆'.repeat(5 - Math.round(product.rating))}
            </span>
            <span className="review-count">({product.reviewCount})</span>
          </div>

          <div className="product-details">
            {product.fabric && <span className="detail-tag">{product.fabric}</span>}
            {product.color?.[0] && <span className="detail-tag">{product.color[0]}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
