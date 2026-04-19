import { createContext, useContext, useReducer, useEffect } from "react";
import { PRODUCTS, ORDERS, USERS_DB } from "../data/seed";

const AppContext = createContext();

const loadState = () => {
  try {
    const products = JSON.parse(localStorage.getItem("sk_products")) || PRODUCTS;
    const orders = JSON.parse(localStorage.getItem("sk_orders")) || ORDERS;
    const user = JSON.parse(localStorage.getItem("sk_user")) || null;
    const cart = JSON.parse(localStorage.getItem("sk_cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("sk_wishlist")) || [];
    return { products, orders, user, cart, wishlist };
  } catch { return { products: PRODUCTS, orders: ORDERS, user: null, cart: [], wishlist: [] }; }
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOGIN": return { ...state, user: action.payload };
    case "LOGOUT": return { ...state, user: null, cart: [], wishlist: [] };
    case "ADD_TO_CART": {
      const existing = state.cart.find(i => i.id === action.payload.id);
      const cart = existing
        ? state.cart.map(i => i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i)
        : [...state.cart, { ...action.payload, qty: 1 }];
      return { ...state, cart };
    }
    case "REMOVE_FROM_CART": return { ...state, cart: state.cart.filter(i => i.id !== action.payload) };
    case "UPDATE_QTY": return { ...state, cart: state.cart.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i) };
    case "CLEAR_CART": return { ...state, cart: [] };
    case "TOGGLE_WISHLIST": {
      const exists = state.wishlist.includes(action.payload);
      return { ...state, wishlist: exists ? state.wishlist.filter(id => id !== action.payload) : [...state.wishlist, action.payload] };
    }
    case "PLACE_ORDER": {
      const order = { id: `ORD${Date.now()}`, user: state.user?.name, email: state.user?.email, date: new Date().toISOString().split("T")[0], total: action.payload.total, status: "Pending", items: action.payload.items };
      return { ...state, orders: [order, ...state.orders], cart: [] };
    }
    case "UPDATE_ORDER_STATUS": return { ...state, orders: state.orders.map(o => o.id === action.payload.id ? { ...o, status: action.payload.status } : o) };
    case "ADD_PRODUCT": return { ...state, products: [action.payload, ...state.products] };
    case "UPDATE_PRODUCT": return { ...state, products: state.products.map(p => p.id === action.payload.id ? action.payload : p) };
    case "DELETE_PRODUCT": return { ...state, products: state.products.filter(p => p.id !== action.payload) };
    default: return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, loadState());

  useEffect(() => { localStorage.setItem("sk_products", JSON.stringify(state.products)); }, [state.products]);
  useEffect(() => { localStorage.setItem("sk_orders", JSON.stringify(state.orders)); }, [state.orders]);
  useEffect(() => { localStorage.setItem("sk_user", JSON.stringify(state.user)); }, [state.user]);
  useEffect(() => { localStorage.setItem("sk_cart", JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem("sk_wishlist", JSON.stringify(state.wishlist)); }, [state.wishlist]);

  const login = (email, password) => {
    const user = USERS_DB.find(u => u.email === email && u.password === password);
    if (user) { dispatch({ type: "LOGIN", payload: user }); return { success: true, user }; }
    return { success: false, error: "Invalid credentials" };
  };

  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AppContext.Provider value={{ ...state, dispatch, login, cartTotal, cartCount }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
