import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsAPI, cartAPI, reviewsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import '../styles/productDetail.css';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await productsAPI.getById(id);
        setProduct(data);
        
        const { data: reviewsData } = await reviewsAPI.getProductReviews(id);
        setReviews(reviewsData);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      await cartAPI.add({ productId: id, quantity });
      alert('Product added to cart!');
    } catch (error) {
      alert('Error adding to cart');
    }
  };

  const handleAddReview = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      await reviewsAPI.add({
        productId: id,
        rating,
        comment: reviewText
      });
      setReviewText('');
      setRating(0);
      alert('Review added successfully!');
    } catch (error) {
      alert('Error adding review');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div>Product not found</div>;

  const discountedPrice = product.discountPrice || product.price;
  const discount = product.discount || 0;

  return (
    <div className="product-detail">
      <div className="detail-container">
        <div className="product-images">
          <img src={product.mainImage || product.images?.[0]} alt={product.name} className="main-image" />
          <div className="thumbnail-images">
            {product.images?.map((img, idx) => (
              <img key={idx} src={img} alt={`Thumbnail ${idx}`} className="thumbnail" />
            ))}
          </div>
        </div>

        <div className="product-info">
          <div className="product-header">
            <h1>{product.name}</h1>
            <p className="product-code">Code: {product.code}</p>
            <p className="category">{product.category}</p>
          </div>

          <div className="pricing">
            <span className="price">₹{discountedPrice}</span>
            {discount > 0 && (
              <>
                <span className="original-price">₹{product.price}</span>
                <span className="discount">{discount}% OFF</span>
              </>
            )}
          </div>

          <div className="rating">
            <span className="stars">★★★★★</span>
            <span className="reviews">({product.reviewCount} reviews)</span>
          </div>

          <div className="details">
            <h3>Product Details</h3>
            <p><strong>Fabric:</strong> {product.fabric}</p>
            <p><strong>Color:</strong> {product.color?.join(', ')}</p>
            <p><strong>Design:</strong> {product.design}</p>
            {product.size && (
              <>
                <p><strong>Fall:</strong> {product.size.fall}</p>
                <p><strong>Pico:</strong> {product.size.pico}</p>
              </>
            )}
            {product.blousePiece?.included && (
              <p><strong>Blouse:</strong> Included ({product.blousePiece.material})</p>
            )}
          </div>

          <div className="description">
            <h3>Description</h3>
            <p>{product.longDescription}</p>
          </div>

          <div className="delivery">
            <h3>Delivery Info</h3>
            <p>{product.deliveryInfo}</p>
          </div>

          <div className="cart-section">
            <div className="quantity">
              <label>Quantity:</label>
              <input 
                type="number" 
                min="1" 
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              />
            </div>
            <button 
              className="add-to-cart-btn" 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>

          {product.whatsappNumber && (
            <a 
              href={`https://wa.me/${product.whatsappNumber}`}
              className="whatsapp-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Inquiry
            </a>
          )}
        </div>
      </div>

      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        
        {token && (
          <div className="add-review">
            <h3>Write a Review</h3>
            <div className="review-form">
              <input 
                type="number" 
                min="1" 
                max="5"
                placeholder="Rating (1-5)"
                value={rating}
                onChange={(e) => setRating(parseInt(e.target.value))}
              />
              <textarea
                placeholder="Your review..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />
              <button onClick={handleAddReview}>Submit Review</button>
            </div>
          </div>
        )}

        <div className="reviews-list">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div key={review._id} className="review-card">
                <div className="review-header">
                  <span className="reviewer">{review.userId?.firstName}</span>
                  <span className="rating">{'★'.repeat(review.rating)}</span>
                </div>
                <p className="review-comment">{review.comment}</p>
                <p className="review-date">{new Date(review.createdAt).toLocaleDateString()}</p>
              </div>
            ))
          ) : (
            <p>No reviews yet. Be the first to review!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
