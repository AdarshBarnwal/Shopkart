import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, Heart, Search, Menu, X, User, LogOut, LayoutDashboard, Package } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, cartCount, dispatch, wishlist } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) { navigate(`/products?search=${encodeURIComponent(searchQuery)}`); setMenuOpen(false); }
  };

  const logout = () => { dispatch({ type: "LOGOUT" }); navigate("/"); };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="nav-logo">
          <span className="logo-dot" />
          <span>SHOP<span className="accent">KART</span></span>
        </Link>

        <form className="nav-search" onSubmit={handleSearch}>
          <Search size={16} />
          <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search products..." />
        </form>

        <div className="nav-links">
          <Link to="/products" className={`nav-link ${location.pathname === "/products" ? "active" : ""}`}>Products</Link>
          <Link to="/products?category=Electronics" className="nav-link">Electronics</Link>
          <Link to="/products?category=Clothing" className="nav-link">Clothing</Link>
        </div>

        <div className="nav-actions">
          <Link to="/wishlist" className="icon-btn" title="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn" title="Cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </Link>
          {user ? (
            <div className="user-menu">
              <button className="user-btn">
                <div className="user-avatar">{user.name[0]}</div>
                <span className="user-name-short">{user.name.split(" ")[0]}</span>
              </button>
              <div className="user-dropdown">
                <div className="dropdown-header">
                  <div className="user-avatar lg">{user.name[0]}</div>
                  <div>
                    <div className="dropdown-name">{user.name}</div>
                    <div className="dropdown-email">{user.email}</div>
                  </div>
                </div>
                {user.role === "admin" && (
                  <Link to="/admin" className="dropdown-item accent-item">
                    <LayoutDashboard size={16} /> Admin Panel
                  </Link>
                )}
                <Link to="/orders" className="dropdown-item">
                  <Package size={16} /> My Orders
                </Link>
                <button onClick={logout} className="dropdown-item danger">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
          )}
          <button className="icon-btn mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <form className="nav-search mobile" onSubmit={handleSearch}>
            <Search size={16} />
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search products..." />
          </form>
          <Link to="/products" onClick={() => setMenuOpen(false)} className="mobile-link">Products</Link>
          <Link to="/products?category=Electronics" onClick={() => setMenuOpen(false)} className="mobile-link">Electronics</Link>
          <Link to="/products?category=Clothing" onClick={() => setMenuOpen(false)} className="mobile-link">Clothing</Link>
          <Link to="/products?category=Books" onClick={() => setMenuOpen(false)} className="mobile-link">Books</Link>
          <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="mobile-link">Wishlist ({wishlist.length})</Link>
          <Link to="/cart" onClick={() => setMenuOpen(false)} className="mobile-link">Cart ({cartCount})</Link>
          {!user && <Link to="/login" onClick={() => setMenuOpen(false)} className="mobile-link">Login / Register</Link>}
          {user && user.role === "admin" && <Link to="/admin" onClick={() => setMenuOpen(false)} className="mobile-link">Admin Panel</Link>}
        </div>
      )}
    </nav>
  );
}
