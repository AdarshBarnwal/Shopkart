import { Link } from "react-router-dom";
import { ArrowRight, Zap, Shield, Truck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/seed";
import "./Home.css";

export default function Home() {
  const { products } = useApp();
  const featured = products.filter(p => p.featured).slice(0, 4);
  const allCategories = CATEGORIES.filter(c => c !== "All");

  return (
    <div className="page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-blob b1" />
          <div className="hero-blob b2" />
          <div className="hero-grid" />
        </div>
        <div className="container hero-content">
          <div className="hero-tag">
            <Zap size={14} fill="currentColor" /> New Season Drops
          </div>
          <h1 className="hero-title">
            Shop the<br />
            <span className="hero-accent">Future</span><br />
            of Retail
          </h1>
          <p className="hero-desc">Premium products curated for the modern lifestyle. Fast delivery, easy returns, unbeatable prices.</p>
          <div className="hero-ctas">
            <Link to="/products" className="btn btn-primary btn-lg">
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link to="/products?category=Electronics" className="btn btn-secondary btn-lg">
              Browse Electronics
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">50K+</span><span>Products</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">2M+</span><span>Customers</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">4.8★</span><span>Rating</span></div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="trust-bar">
        <div className="container trust-inner">
          <div className="trust-item"><Truck size={20} /> <span>Free shipping on orders ₹999+</span></div>
          <div className="trust-item"><Shield size={20} /> <span>Secure payments</span></div>
          <div className="trust-item"><Zap size={20} /> <span>24/7 customer support</span></div>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-label">Browse</div>
          <div className="section-head-row">
            <h2 className="section-title">Shop by Category</h2>
            <Link to="/products" className="btn btn-ghost">View All <ArrowRight size={16} /></Link>
          </div>
          <div className="categories-grid">
            {allCategories.map(cat => (
              <Link key={cat} to={`/products?category=${cat}`} className="cat-card">
                <span className="cat-name">{cat}</span>
                <ArrowRight size={16} className="cat-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-label">Handpicked</div>
          <div className="section-head-row">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="btn btn-ghost">See All <ArrowRight size={16} /></Link>
          </div>
          <div className="grid-4">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2 className="cta-title">Unlock Exclusive Deals</h2>
              <p className="cta-sub">Create an account and get ₹500 off your first order.</p>
            </div>
            <Link to="/login" className="btn btn-primary btn-lg">Get Started <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="nav-logo-text">SHOP<span style={{color:"var(--accent)"}}>KART</span></span>
            <p>Premium e-commerce for the modern shopper.</p>
          </div>
          <div className="footer-links">
            <span className="footer-head">Shop</span>
            <Link to="/products">All Products</Link>
            <Link to="/products?category=Electronics">Electronics</Link>
            <Link to="/products?category=Clothing">Clothing</Link>
          </div>
          <div className="footer-links">
            <span className="footer-head">Account</span>
            <Link to="/login">Login</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/wishlist">Wishlist</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">© 2025 ShopKart. Built with React + Vite.</div>
        </div>
      </footer>
    </div>
  );
}
