import { Link } from "react-router-dom";
import { Package, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import "./Orders.css";

export default function Orders() {
  const { orders, user } = useApp();

  if (!user) return (
    <div className="page"><div className="container">
      <div className="empty-state" style={{marginTop: 80}}>
        <Package size={64} />
        <h3>Please login to view orders</h3>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    </div></div>
  );

  const myOrders = user.role === "admin"
    ? orders
    : orders.filter(o => o.email === user.email);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <div className="section-label">{user.role === "admin" ? "All Orders" : "My Orders"}</div>
          <h1 className="section-title">{myOrders.length} Order{myOrders.length !== 1 ? "s" : ""}</h1>
        </div>

        {myOrders.length === 0 ? (
          <div className="empty-state">
            <Package size={64} />
            <h3>No orders yet</h3>
            <p>Your placed orders will appear here.</p>
            <Link to="/products" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {myOrders.map(order => (
              <div key={order.id} className="order-card card">
                <div className="order-header">
                  <div>
                    <span className="order-id">{order.id}</span>
                    <span className="order-date">{new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                  <span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span>
                </div>
                <div className="order-items">
                  {order.items.map((item, i) => (
                    <span key={i} className="order-item-pill">{item.name} × {item.qty}</span>
                  ))}
                </div>
                <div className="order-footer">
                  {user.role === "admin" && <span className="order-user">👤 {order.user}</span>}
                  <span className="order-total">₹{order.total.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
