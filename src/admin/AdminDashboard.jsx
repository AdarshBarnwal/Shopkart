import { useApp } from "../context/AppContext";
import AdminLayout from "./AdminLayout";
import "./AdminDashboard.css";

const StatCard = ({ label, value, sub, color }) => (
  <div className="stat-card" style={{"--accent-color": color}}>
    <div className="stat-card-label">{label}</div>
    <div className="stat-card-value">{value}</div>
    <div className="stat-card-sub">{sub}</div>
  </div>
);

export default function AdminDashboard() {
  const { products, orders } = useApp();

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === "Pending" || o.status === "Processing").length;
  const lowStock = products.filter(p => p.stock <= 20).length;
  const avgOrder = orders.length ? Math.round(totalRevenue / orders.length) : 0;

  const statusGroups = ["Pending", "Processing", "Shipped", "Delivered"].map(s => ({
    status: s,
    count: orders.filter(o => o.status === s).length,
  }));

  const categoryRevenue = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + p.price * (p.reviews / 100);
    return acc;
  }, {});
  const catData = Object.entries(categoryRevenue).sort((a, b) => b[1] - a[1]);
  const maxCat = Math.max(...catData.map(c => c[1]));

  const recentOrders = [...orders].slice(0, 5);

  return (
    <AdminLayout>
      <div className="dash-greeting">
        <div>
          <div className="section-label">Overview</div>
          <h1 className="section-title" style={{fontSize: 28}}>Dashboard</h1>
        </div>
        <span className="dash-date">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</span>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard label="Total Revenue" value={`₹${(totalRevenue / 1000).toFixed(1)}K`} sub={`${orders.length} total orders`} color="var(--accent)" />
        <StatCard label="Pending / Processing" value={pendingOrders} sub="Need attention" color="var(--warning)" />
        <StatCard label="Total Products" value={products.length} sub={`${lowStock} low stock`} color="var(--accent3)" />
        <StatCard label="Avg Order Value" value={`₹${avgOrder.toLocaleString()}`} sub="Per order" color="var(--accent2)" />
      </div>

      <div className="dash-grid-2">
        {/* Order Status Breakdown */}
        <div className="card">
          <h3 className="card-title">Order Status</h3>
          <div className="status-chart">
            {statusGroups.map(({ status, count }) => (
              <div key={status} className="status-bar-row">
                <span className="status-bar-label">{status}</span>
                <div className="status-bar-track">
                  <div
                    className={`status-bar-fill status-fill-${status.toLowerCase()}`}
                    style={{ width: `${orders.length ? (count / orders.length) * 100 : 0}%` }}
                  />
                </div>
                <span className="status-bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Revenue */}
        <div className="card">
          <h3 className="card-title">Revenue by Category</h3>
          <div className="cat-chart">
            {catData.map(([cat, val]) => (
              <div key={cat} className="cat-bar-row">
                <span className="cat-bar-label">{cat}</span>
                <div className="cat-bar-track">
                  <div className="cat-bar-fill" style={{ width: `${(val / maxCat) * 100}%` }} />
                </div>
                <span className="cat-bar-val">₹{(val / 1000).toFixed(1)}K</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card" style={{marginTop: 24}}>
        <div className="card-header-row">
          <h3 className="card-title">Recent Orders</h3>
          <a href="/admin/orders" className="btn btn-ghost btn-sm">View All →</a>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id}>
                  <td className="order-id-cell">{order.id}</td>
                  <td>{order.user}</td>
                  <td className="muted">{new Date(order.date).toLocaleDateString("en-IN")}</td>
                  <td className="amount-cell">₹{order.total.toLocaleString()}</td>
                  <td><span className={`badge badge-${order.status.toLowerCase()}`}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStock > 0 && (
        <div className="card alert-card" style={{marginTop: 24}}>
          <h3 className="card-title">⚠ Low Stock Alert</h3>
          <div className="low-stock-grid">
            {products.filter(p => p.stock <= 20).map(p => (
              <div key={p.id} className="low-stock-item">
                <img src={p.image} alt={p.name} />
                <div>
                  <div className="low-stock-name">{p.name}</div>
                  <div className="low-stock-qty">{p.stock} units left</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
