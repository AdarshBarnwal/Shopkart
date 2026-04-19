import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/seed";
import "./Products.css";

export default function Products() {
  const { products } = useApp();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get("category") || "All");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [showFilters, setShowFilters] = useState(false);
  const searchQuery = searchParams.get("search") || "";

  const filtered = useMemo(() => {
    let result = [...products];
    if (searchQuery) result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    if (activeCategory !== "All") result = result.filter(p => p.category === activeCategory);
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case "price-asc": return result.sort((a, b) => a.price - b.price);
      case "price-desc": return result.sort((a, b) => b.price - a.price);
      case "rating": return result.sort((a, b) => b.rating - a.rating);
      case "reviews": return result.sort((a, b) => b.reviews - a.reviews);
      default: return result;
    }
  }, [products, activeCategory, sortBy, priceRange, searchQuery]);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          {searchQuery ? (
            <><div className="section-label">Search Results</div><h1 className="section-title">"{searchQuery}"<span className="result-count"> — {filtered.length} found</span></h1></>
          ) : (
            <><div className="section-label">Catalog</div><h1 className="section-title">All Products</h1></>
          )}
        </div>

        <div className="products-layout">
          {/* Filters Sidebar */}
          <aside className={`filters-sidebar ${showFilters ? "open" : ""}`}>
            <div className="filter-section">
              <h3 className="filter-title">Categories</h3>
              {CATEGORIES.map(cat => (
                <button key={cat} className={`filter-cat ${activeCategory === cat ? "active" : ""}`} onClick={() => setActiveCategory(cat)}>
                  {cat}
                  <span className="filter-count">{cat === "All" ? products.length : products.filter(p => p.category === cat).length}</span>
                </button>
              ))}
            </div>
            <div className="filter-section">
              <h3 className="filter-title">Max Price</h3>
              <div className="price-display">₹{priceRange[1].toLocaleString()}</div>
              <input type="range" min="0" max="15000" step="500" value={priceRange[1]} onChange={e => setPriceRange([0, Number(e.target.value)])} className="range-input" />
              <div className="range-labels"><span>₹0</span><span>₹15,000</span></div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="products-main">
            <div className="products-toolbar">
              <button className="btn btn-secondary btn-sm filter-toggle" onClick={() => setShowFilters(!showFilters)}>
                <SlidersHorizontal size={16} /> Filters
              </button>
              <span className="result-info">{filtered.length} products</span>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="input sort-select">
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviewed</option>
              </select>
            </div>

            {/* Active Filters */}
            {(activeCategory !== "All" || searchQuery) && (
              <div className="active-filters">
                {activeCategory !== "All" && (
                  <span className="filter-tag">{activeCategory} <button onClick={() => setActiveCategory("All")}><X size={12} /></button></span>
                )}
                {searchQuery && (
                  <span className="filter-tag">"{searchQuery}" <a href="/products"><X size={12} /></a></span>
                )}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search query.</p>
                <button className="btn btn-primary" onClick={() => { setActiveCategory("All"); setPriceRange([0, 15000]); }}>Reset Filters</button>
              </div>
            ) : (
              <div className="grid-4">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
