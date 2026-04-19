import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Cart.css";

export default function Cart() {
  const { cart, cartTotal, cartCount, dispatch, user } = useApp();
  const navigate = useNavigate();

  const checkout = () => {
    if (!user) { navigate("/login"); return; }
    const items = cart.map(i => ({ productId: i.id, name: i.name, qty: i.qty, price: i.price }));
    dispatch({ type: "PLACE_ORDER", payload: { total: cartTotal, items } });
    navigate("/orders");
    setTimeout(() => {
      const t = document.createElement("div");
      t.className = "toast"; t.textContent = "🎉 Order placed successfully!";
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 3000);
    }, 100);
  };

  if (cart.length === 0) return (
    <div className="page"><div className="container">
      <div className="empty-state" style={{marginTop: 80}}>
        <ShoppingBag size={64} />
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-primary">Start Shopping</Link>
      </div>
    </div></div>
  );

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">Your Cart</div>
          <h1 className="section-title">{cartCount} Item{cartCount !== 1 ? "s" : ""}</h1>
        </div>
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <Link to={`/products/${item.id}`}>
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/products/${item.id}`} className="cart-item-name">{item.name}</Link>
                  <div className="cart-item-category">{item.category}</div>
                  <div className="cart-item-price">₹{item.price.toLocaleString()}</div>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-ctrl">
                    <button onClick={() => item.qty > 1 ? dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.qty - 1 } }) : dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.qty + 1 } })}>+</button>
                  </div>
                  <div className="cart-item-subtotal">₹{(item.price * item.qty).toLocaleString()}</div>
                  <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })} className="btn btn-ghost btn-sm"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary card">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-rows">
              {cart.map(i => (
                <div key={i.id} className="summary-row">
                  <span className="summary-item-name">{i.name} × {i.qty}</span>
                  <span>₹{(i.price * i.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider" />
            <div className="summary-row">
              <span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span><span className="text-success">{cartTotal >= 999 ? "FREE" : "₹49"}</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-total">
              <span>Total</span>
              <span>₹{(cartTotal + (cartTotal >= 999 ? 0 : 49)).toLocaleString()}</span>
            </div>
            <button onClick={checkout} className="btn btn-primary btn-lg btn-full" style={{marginTop: 20}}>
              {user ? "Place Order" : "Login to Checkout"} <ArrowRight size={18} />
            </button>
            <Link to="/products" className="btn btn-ghost btn-full" style={{marginTop: 8}}>Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
