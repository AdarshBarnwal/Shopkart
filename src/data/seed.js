export const CATEGORIES = ["All", "Electronics", "Clothing", "Books", "Home", "Sports"];

export const PRODUCTS = [
  { id: "p1", name: "Wireless Noise-Cancelling Headphones", price: 2999, originalPrice: 4999, category: "Electronics", rating: 4.7, reviews: 1243, stock: 45, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", description: "Premium sound experience with 30hr battery life and active noise cancellation.", featured: true },
  { id: "p2", name: "Smart Watch Series X", price: 8999, originalPrice: 11999, category: "Electronics", rating: 4.5, reviews: 892, stock: 30, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", description: "Health tracking, GPS, AMOLED display with always-on mode.", featured: true },
  { id: "p3", name: "Men's Classic Leather Jacket", price: 3499, originalPrice: 5999, category: "Clothing", rating: 4.6, reviews: 567, stock: 20, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80", description: "Genuine leather, slim fit, perfect for all seasons.", featured: false },
  { id: "p4", name: "Mechanical Keyboard RGB", price: 4499, originalPrice: 5999, category: "Electronics", rating: 4.8, reviews: 2103, stock: 60, image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80", description: "Tactile switches, customizable RGB, aluminium frame.", featured: true },
  { id: "p5", name: "The Design of Everyday Things", price: 499, originalPrice: 699, category: "Books", rating: 4.9, reviews: 3421, stock: 200, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80", description: "Classic book on UX and design principles by Don Norman.", featured: false },
  { id: "p6", name: "Yoga Mat Premium", price: 1299, originalPrice: 1999, category: "Sports", rating: 4.4, reviews: 768, stock: 80, image: "https://images.unsplash.com/photo-1601925228245-f8e3e5b0f168?w=400&q=80", description: "6mm thick, anti-slip, eco-friendly material.", featured: false },
  { id: "p7", name: "Minimalist Desk Lamp", price: 2199, originalPrice: 2999, category: "Home", rating: 4.3, reviews: 432, stock: 35, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80", description: "USB-C charging, touch dimmer, 3 color temperatures.", featured: true },
  { id: "p8", name: "Running Shoes Pro", price: 5499, originalPrice: 7999, category: "Sports", rating: 4.6, reviews: 1654, stock: 25, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", description: "Lightweight mesh, responsive cushioning, breathable.", featured: false },
  { id: "p9", name: "Ceramic Coffee Mug Set", price: 799, originalPrice: 1199, category: "Home", rating: 4.2, reviews: 312, stock: 150, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80", description: "Set of 4 handcrafted mugs, dishwasher safe.", featured: false },
  { id: "p10", name: "Graphic Design Tee", price: 599, originalPrice: 999, category: "Clothing", rating: 4.1, reviews: 233, stock: 90, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80", description: "100% cotton, premium print, unisex fit.", featured: false },
  { id: "p11", name: "Portable Bluetooth Speaker", price: 1799, originalPrice: 2999, category: "Electronics", rating: 4.5, reviews: 987, stock: 55, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", description: "360° sound, waterproof IPX7, 20hr playtime.", featured: false },
  { id: "p12", name: "Atomic Habits - James Clear", price: 349, originalPrice: 499, category: "Books", rating: 4.8, reviews: 5678, stock: 300, image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&q=80", description: "Build good habits, break bad ones. #1 bestseller.", featured: true },
];

export const ORDERS = [
  { id: "ORD001", user: "Rahul Sharma", email: "rahul@example.com", date: "2025-04-10", total: 11998, status: "Delivered", items: [{ productId: "p1", name: "Wireless Headphones", qty: 2, price: 2999 }, { productId: "p7", name: "Desk Lamp", qty: 2, price: 2199 }] },
  { id: "ORD002", user: "Priya Singh", email: "priya@example.com", date: "2025-04-12", total: 8999, status: "Processing", items: [{ productId: "p2", name: "Smart Watch", qty: 1, price: 8999 }] },
  { id: "ORD003", user: "Amit Kumar", email: "amit@example.com", date: "2025-04-13", total: 5848, status: "Shipped", items: [{ productId: "p5", name: "Design Book", qty: 1, price: 499 }, { productId: "p10", name: "Graphic Tee", qty: 1, price: 599 }, { productId: "p6", name: "Yoga Mat", qty: 1, price: 1299 }, { productId: "p9", name: "Mug Set", qty: 1, price: 799 }] },
  { id: "ORD004", user: "Sneha Verma", email: "sneha@example.com", date: "2025-04-14", total: 4499, status: "Pending", items: [{ productId: "p4", name: "Mechanical Keyboard", qty: 1, price: 4499 }] },
  { id: "ORD005", user: "Karan Mehta", email: "karan@example.com", date: "2025-04-15", total: 12797, status: "Processing", items: [{ productId: "p8", name: "Running Shoes", qty: 1, price: 5499 }, { productId: "p11", name: "BT Speaker", qty: 1, price: 1799 }, { productId: "p3", name: "Leather Jacket", qty: 1, price: 3499 }] },
];

export const USERS_DB = [
  { id: "u1", name: "Admin User", email: "admin@shopkart.com", password: "admin123", role: "admin" },
  { id: "u2", name: "Rahul Sharma", email: "rahul@example.com", password: "user123", role: "user" },
];
