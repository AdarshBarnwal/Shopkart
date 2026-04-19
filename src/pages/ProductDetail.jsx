import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingCart, Star, ArrowLeft, Package, RefreshCw, Shield, Truck } from "lucide-react";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";
import "./ProductDetail.css";

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}

export default function ProductDetail() {
  const { id } = useParams();
  const { products, dispatch, wishlist } = useApp();
  const [qty, setQty] = useState(1);

  const product = products.find(p => p.id === id);
  if (!product) return <div className="page"><div className="container empty-state"><h3>Product not found</h3><Link to="/products" className="btn btn-primary">Back to Products</Link></div></div>;

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const isWishlisted = wishlist.includes(product.id);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const addToCart = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: "ADD_TO_CART", payload: product });
    showToast(`${qty}x ${product.name} added to cart!`);
  };

  return (
    <div className="page">
      <div className="container">
        <Link to="/products" className="back-btn"><ArrowLeft size={16} /> Back to Products</Link>
        <div className="detail-layout">
          <div className="detail-image-section">
            <div className="detail-image-wrap">
              <img src={product.image} alt={product.name} />
              {discount > 0 && <span className="detail-discount-badge">-{discount}% OFF</span>}
            </div>
          </div>
          <div className="detail-info">
            <div className="detail-category">{product.category}</div>
            <h1 className="detail-title">{product.name}</h1>
            <div className="detail-rating">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} style={{color: "var(--warning)"}} />
              ))}
              <span className="rating-val">{product.rating}</span>
              <span className="rating-cnt">({product.reviews.toLocaleString()} reviews)</span>
            </div>
            <p className="detail-desc">{product.description}</p>
            <div className="detail-price-row">
              <span className="detail-price">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && <span className="detail-original">₹{product.originalPrice.toLocaleString()}</span>}
              {discount > 0 && <span className="detail-save">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>}
            </div>
            <div className="stock-info">
              <span className={product.stock > 10 ? "in-stock" : "low-stock"}>
                {product.stock > 10 ? "● In Stock" : `● Only ${product.stock} left`}
              </span>
            </div>
            <div className="qty-row">
              <span className="qty-label">Qty</span>
              <div className="qty-ctrl">
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
              </div>
            </div>
            <div className="detail-actions">
              <button onClick={addToCart} className="btn btn-primary btn-lg btn-full"><ShoppingCart size={20} /> Add to Cart</button>
              <button onClick={() => dispatch({ type: "TOGGLE_WISHLIST", payload: product.id })} className={`btn btn-secondary btn-lg wishlist-toggle ${isWishlisted ? "wishlisted" : ""}`}>
                <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="detail-perks">
              <div className="perk"><Truck size={18} /> Free delivery above ₹999</div>
              <div className="perk"><RefreshCw size={18} /> 7-day returns</div>
              <div className="perk"><Shield size={18} /> Secure checkout</div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="related-section">
            <div className="section-label">More Like This</div>
            <h2 className="section-title" style={{marginBottom: 32}}>Related Products</h2>
            <div className="grid-4">{related.map(p => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
