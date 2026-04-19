import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { dispatch, wishlist, user } = useApp();
  const isWishlisted = wishlist.includes(product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const addToCart = (e) => {
    e.preventDefault();
    dispatch({ type: "ADD_TO_CART", payload: product });
    showToast("Added to cart!");
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    dispatch({ type: "TOGGLE_WISHLIST", payload: product.id });
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="product-badges">
          {discount > 0 && <span className="discount-badge">-{discount}%</span>}
        </div>
        <button onClick={toggleWishlist} className={`wishlist-btn ${isWishlisted ? "active" : ""}`}>
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
        <div className="product-overlay">
          <button onClick={addToCart} className="quick-add-btn">
            <ShoppingCart size={16} /> Quick Add
          </button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <Star size={13} fill="currentColor" />
          <span>{product.rating}</span>
          <span className="rating-count">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="product-price-row">
          <span className="product-price">₹{product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <span className="product-original">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </Link>
  );
}

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}
