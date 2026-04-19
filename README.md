# 🛒 ShopKart — Full-Stack E-Commerce + Admin Panel

A complete, production-style e-commerce app built with **React 18 + Vite**.

## 🚀 Quick Start

```bash
npm install
npm run dev
# Open http://localhost:5173
```

## 🔐 Demo Credentials

| Role  | Email                 | Password |
|-------|-----------------------|----------|
| 👤 User  | rahul@example.com  | user123  |
| 🛡️ Admin | admin@shopkart.com | admin123 |

## 📄 Pages

### Store
- `/` — Home (hero, categories, featured products)
- `/products` — Catalog (filter, sort, search)
- `/products/:id` — Product detail
- `/cart` — Cart & checkout
- `/wishlist` — Saved items
- `/orders` — Order history
- `/login` — Authentication

### Admin Panel
- `/admin` — Dashboard (KPIs, charts, low stock)
- `/admin/products` — CRUD products (add/edit/delete modal)
- `/admin/orders` — Order management + status updates
- `/admin/analytics` — Revenue charts, top products, category breakdown

## 🏗️ Stack
React 18 · Vite · React Router v6 · Context API + useReducer · localStorage · lucide-react · Custom CSS

## 🔌 Backend Integration
Replace localStorage operations in `src/context/AppContext.jsx` with your Express/MongoDB API calls.
