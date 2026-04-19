import { useState } from "react";
import { Plus, Pencil, Trash2, X, Search, ImageIcon } from "lucide-react";
import AdminLayout from "./AdminLayout";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/seed";
import "./AdminProducts.css";

const EMPTY_FORM = { name: "", price: "", originalPrice: "", category: "Electronics", stock: "", image: "", description: "", featured: false };

export default function AdminProducts() {
  const { products, dispatch } = useApp();
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(EMPTY_FORM); setEditProduct(null); setShowModal(true); };
  const openEdit = (p) => { setForm({ ...p, price: String(p.price), originalPrice: String(p.originalPrice), stock: String(p.stock) }); setEditProduct(p); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditProduct(null); setForm(EMPTY_FORM); };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), originalPrice: Number(form.originalPrice), stock: Number(form.stock), rating: editProduct?.rating || 4.0, reviews: editProduct?.reviews || 0, id: editProduct?.id || `p${Date.now()}` };
    if (editProduct) dispatch({ type: "UPDATE_PRODUCT", payload });
    else dispatch({ type: "ADD_PRODUCT", payload });
    closeModal();
    showToast(editProduct ? "Product updated!" : "Product added!");
  };

  const handleDelete = (id) => { dispatch({ type: "DELETE_PRODUCT", payload: id }); setDeleteConfirm(null); showToast("Product deleted."); };

  return (
    <AdminLayout>
      <div className="ap-header">
        <div>
          <div className="section-label">Inventory</div>
          <h2 className="section-title" style={{fontSize: 26}}>Products ({products.length})</h2>
        </div>
        <button onClick={openAdd} className="btn btn-primary"><Plus size={18} /> Add Product</button>
      </div>

      <div className="ap-search-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input className="input" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <span className="result-info">{filtered.length} of {products.length}</span>
      </div>

      <div className="card" style={{padding: 0, overflow: "hidden"}}>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="prod-cell">
                      <img src={p.image} alt={p.name} className="prod-thumb" />
                      <span className="prod-name">{p.name}</span>
                    </div>
                  </td>
                  <td><span className="cat-tag">{p.category}</span></td>
                  <td>
                    <div className="price-cell">
                      <span className="price-main">₹{p.price.toLocaleString()}</span>
                      {p.originalPrice > p.price && <span className="price-orig">₹{p.originalPrice.toLocaleString()}</span>}
                    </div>
                  </td>
                  <td><span className={p.stock <= 10 ? "stock-low" : p.stock <= 25 ? "stock-mid" : "stock-ok"}>{p.stock}</span></td>
                  <td>⭐ {p.rating}</td>
                  <td>{p.featured ? <span className="featured-dot">●</span> : <span className="not-featured-dot">○</span>}</td>
                  <td>
                    <div className="action-btns">
                      <button onClick={() => openEdit(p)} className="btn btn-ghost btn-sm"><Pencil size={14} /></button>
                      <button onClick={() => setDeleteConfirm(p)} className="btn btn-danger btn-sm"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editProduct ? "Edit Product" : "Add New Product"}</h3>
              <button onClick={closeModal} className="btn btn-ghost btn-sm"><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="input-group">
                  <label>Product Name</label>
                  <input className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="e.g. Wireless Headphones" />
                </div>
                <div className="input-group">
                  <label>Category</label>
                  <select className="input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                    {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="input-group">
                  <label>Sale Price (₹)</label>
                  <input className="input" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required placeholder="2999" />
                </div>
                <div className="input-group">
                  <label>Original Price (₹)</label>
                  <input className="input" type="number" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})} required placeholder="4999" />
                </div>
                <div className="input-group">
                  <label>Stock</label>
                  <input className="input" type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required placeholder="50" />
                </div>
              </div>
              <div className="input-group">
                <label>Image URL</label>
                <input className="input" value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://images.unsplash.com/..." />
              </div>
              <div className="input-group">
                <label>Description</label>
                <textarea className="input" rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Short product description..." />
              </div>
              <label className="checkbox-label">
                <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} />
                <span>Featured on homepage</span>
              </label>
              <div className="modal-footer">
                <button type="button" onClick={closeModal} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">{editProduct ? "Save Changes" : "Add Product"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal confirm-modal" onClick={e => e.stopPropagation()}>
            <h3>Delete Product?</h3>
            <p>Are you sure you want to delete <strong>{deleteConfirm.name}</strong>? This cannot be undone.</p>
            <div className="modal-footer">
              <button onClick={() => setDeleteConfirm(null)} className="btn btn-secondary">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm.id)} className="btn btn-danger">Delete</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}
