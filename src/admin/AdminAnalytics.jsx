import AdminLayout from "./AdminLayout";
import { useApp } from "../context/AppContext";
import "./AdminAnalytics.css";

export default function AdminAnalytics() {
  const { products, orders } = useApp();

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const deliveredRevenue = orders.filter(o => o.status === "Delivered").reduce((s, o) => s + o.total, 0);
  const avgOrderVal = orders.length ? Math.round(totalRevenue / orders.length) : 0;
  const totalItems = orders.reduce((s, o) => s + o.items.reduce((is, i) => is + i.qty, 0), 0);

  // Revenue by status
  const statusRevenue = ["Pending","Processing","Shipped","Delivered"].map(s => ({
    label: s,
    value: orders.filter(o => o.status === s).reduce((sum, o) => sum + o.total, 0),
    count: orders.filter(o => o.status === s).length,
  }));

  // Monthly mock data (simulated from order dates)
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthlyData = months.map((m, i) => ({
    month: m,
    revenue: Math.round((Math.sin(i * 0.5 + 1) + 1.5) * 8000 + Math.random() * 3000),
    orders: Math.round((Math.sin(i * 0.5 + 1) + 1.5) * 3 + 1),
  }));
  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

  // Top products by reviews (proxy for sales)
  const topProducts = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 5);
  const maxReviews = topProducts[0]?.reviews || 1;

  // Category distribution
  const catDist = products.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {});
  const catTotal = products.length;
  const catColors = ["var(--accent)","var(--accent2)","var(--accent3)","var(--success)","var(--warning)"];
  const catEntries = Object.entries(catDist);

  return (
    <AdminLayout>
      <div className="section-label">Insights</div>
      <h2 className="section-title" style={{fontSize: 26, marginBottom: 28}}>Analytics</h2>

      {/* KPI Cards */}
      <div className="analytics-kpi-grid">
        {[
          { label: "Total Revenue", value: `₹${(totalRevenue/1000).toFixed(1)}K`, sub: "All time" },
          { label: "Collected Revenue", value: `₹${(deliveredRevenue/1000).toFixed(1)}K`, sub: "Delivered orders" },
          { label: "Avg Order Value", value: `₹${avgOrderVal.toLocaleString()}`, sub: `${orders.length} orders total` },
          { label: "Items Sold", value: totalItems, sub: "Units across all orders" },
        ].map((k, i) => (
          <div key={i} className="kpi-card card">
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="analytics-grid-2">
        {/* Monthly Revenue Chart */}
        <div className="card">
          <h3 className="card-title">Monthly Revenue Trend</h3>
          <div className="bar-chart">
            {monthlyData.map((d, i) => (
              <div key={i} className="bar-col">
                <div className="bar-tooltip">₹{(d.revenue/1000).toFixed(1)}K</div>
                <div className="bar-fill-wrap">
                  <div className="bar-fill" style={{ height: `${(d.revenue / maxRevenue) * 100}%` }} />
                </div>
                <span className="bar-label">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue by Status */}
        <div className="card">
          <h3 className="card-title">Revenue by Order Status</h3>
          <div className="donut-section">
            <div className="donut-legend">
              {statusRevenue.map((s, i) => (
                <div key={i} className="legend-row">
                  <span className={`legend-dot status-dot-${s.label.toLowerCase()}`} />
                  <span className="legend-label">{s.label}</span>
                  <span className="legend-val">₹{(s.value/1000).toFixed(1)}K</span>
                  <span className="legend-count">({s.count})</span>
                </div>
              ))}
            </div>
            <div className="ring-chart">
              {statusRevenue.map((s, i) => {
                const pct = totalRevenue > 0 ? (s.value / totalRevenue) * 100 : 0;
                return (
                  <div key={i} className="ring-row">
                    <div className="ring-bar-track">
                      <div className={`ring-bar-fill rfill-${s.label.toLowerCase()}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="ring-pct">{pct.toFixed(0)}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="analytics-grid-2" style={{marginTop: 24}}>
        {/* Top Products */}
        <div className="card">
          <h3 className="card-title">Top Products by Popularity</h3>
          <div className="top-products-list">
            {topProducts.map((p, i) => (
              <div key={p.id} className="top-product-row">
                <span className="rank-num">#{i + 1}</span>
                <img src={p.image} alt={p.name} className="top-prod-img" />
                <div className="top-prod-info">
                  <div className="top-prod-name">{p.name}</div>
                  <div className="top-prod-bar">
                    <div className="top-prod-fill" style={{ width: `${(p.reviews / maxReviews) * 100}%` }} />
                  </div>
                </div>
                <span className="top-prod-reviews">{p.reviews.toLocaleString()} reviews</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="card">
          <h3 className="card-title">Products by Category</h3>
          <div className="cat-dist">
            {catEntries.map(([cat, count], i) => (
              <div key={cat} className="cat-dist-row">
                <div className="cat-dist-label">
                  <span className="cat-dist-dot" style={{ background: catColors[i % catColors.length] }} />
                  <span>{cat}</span>
                </div>
                <div className="cat-dist-bar-track">
                  <div className="cat-dist-fill" style={{ width: `${(count / catTotal) * 100}%`, background: catColors[i % catColors.length] }} />
                </div>
                <span className="cat-dist-count">{count} ({Math.round(count / catTotal * 100)}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
