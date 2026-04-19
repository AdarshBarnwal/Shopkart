import { useState } from "react";
import { ChevronDown, Search, Filter } from "lucide-react";
import AdminLayout from "./AdminLayout";
import { useApp } from "../context/AppContext";
import "./AdminOrders.css";

const STATUSES = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const { orders, dispatch } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedOrder, setExpandedOrder] = useState(null);

  const filtered = orders.filter(o => {
    const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.user.toLowerCase().includes(search.toLowerCase()) || o.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id, status) => {
    dispatch({ type: "UPDATE_ORDER_STATUS", payload: { id, status } });
    showToast(`Order ${id} → ${status}`);
  };

  return (
    <AdminLayout>
      <div className="ao-header">
        <div>
          <div className="section-label">Manage</div>
          <h2 className="section-title" style={{fontSize: 26}}>Orders ({orders.length})</h2>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="status-tabs">
        {STATUSES.map(s => (
          <button key={s} className={`status-tab ${statusFilter === s ? "active" : ""}`} onClick={() => setStatusFilter(s)}>
            {s}
            <span className="tab-count">{s === "All" ? orders.length : orders.filter(o => o.status === s).length}</span>
          </button>
        ))}
      </div>

      <div className="ao-search-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input className="input" placeholder="Search by order ID, customer name, email..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <span className="result-info">{filtered.length} results</span>
      </div>

      <div className="orders-admin-list">
        {filtered.length === 0 ? (
          <div className="card empty-state"><h3>No orders found</h3></div>
        ) : filtered.map(order => (
          <div key={order.id} className={`order-admin-card card ${expandedOrder === order.id ? "expanded" : ""}`}>
            <div className="order-admin-row" onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
              <div className="order-admin-id">{order.id}</div>
              <div className="order-admin-customer">
                <div className="order-cust-name">{order.user}</div>
                <div className="order-cust-email">{order.email}</div>
              </div>
              <div className="order-admin-date">{new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</div>
              <div className="order-admin-amount">₹{order.total.toLocaleString()}</div>
              <span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span>
              <ChevronDown size={16} className={`expand-icon ${expandedOrder === order.id ? "rotated" : ""}`} />
            </div>

            {expandedOrder === order.id && (
              <div className="order-admin-detail">
                <div className="order-items-table">
                  <div className="order-items-head">
                    <span>Item</span><span>Qty</span><span>Price</span><span>Subtotal</span>
                  </div>
                  {order.items.map((item, i) => (
                    <div key={i} className="order-item-row">
                      <span>{item.name}</span>
                      <span>× {item.qty}</span>
                      <span>₹{item.price.toLocaleString()}</span>
                      <span className="item-subtotal">₹{(item.price * item.qty).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="order-items-total">
                    <span>Total</span><span></span><span></span>
                    <span className="item-subtotal total-val">₹{order.total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="status-update-row">
                  <span className="status-update-label">Update Status:</span>
                  <div className="status-btns">
                    {["Pending","Processing","Shipped","Delivered","Cancelled"].map(s => (
                      <button
                        key={s}
                        className={`status-opt-btn ${order.status === s ? "active" : ""}`}
                        onClick={() => updateStatus(order.id, s)}
                      >{s}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}
