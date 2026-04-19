import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useApp } from "../context/AppContext";

export default function Wishlist() {
  const { wishlist, products } = useApp();
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">Saved Items</div>
          <h1 className="section-title">Wishlist ({wishlistProducts.length})</h1>
        </div>
        {wishlistProducts.length === 0 ? (
          <div className="empty-state">
            <Heart size={64} />
            <h3>Your wishlist is empty</h3>
            <p>Save products you love to your wishlist.</p>
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
          </div>
        ) : (
          <div className="grid-4">
            {wishlistProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
