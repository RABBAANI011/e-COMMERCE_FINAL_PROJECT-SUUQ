import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getProduct } from './data/products';
import { DELIVERY_FEE, FREE_DELIVERY_FROM } from './data/store';
import { load, save } from './lib/storage';

const CART_KEY = 'suuqa.cart';
const ORDERS_KEY = 'suuqa.orders';
const COMPLAINTS_KEY = 'suuqa.complaints';
const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

const loadOrders = () => {
  const saved = load(ORDERS_KEY, []);
  return Array.isArray(saved) ? saved.filter((o) => o && Array.isArray(o.items)) : [];
};

const loadComplaints = () => {
  const saved = load(COMPLAINTS_KEY, []);
  return Array.isArray(saved) ? saved.filter((c) => c && c.number && typeof c.phone === 'string') : [];
};

// What is left to buy: the starting stock minus everything already ordered.
const stockLeft = (id, orders) => {
  const sold = orders.flatMap((o) => o.items).reduce((n, i) => (i.id === id ? n + i.qty : n), 0);
  return Math.max(0, (getProduct(id)?.stock ?? 0) - sold);
};

// Drop unknown products and bad quantities, and never exceed the stock.
const cleanCart = (cart, orders) =>
  (Array.isArray(cart) ? cart : [])
    .filter((i) => i && getProduct(i.id) && Number.isInteger(i.qty) && i.qty > 0)
    .map((i) => ({ id: i.id, qty: Math.min(i.qty, stockLeft(i.id, orders)) }))
    .filter((i) => i.qty > 0);

const loadCart = (orders) => cleanCart(load(CART_KEY, []), orders);

export function StoreProvider({ children }) {
  const [orders, setOrders] = useState(loadOrders);
  const [cart, setCart] = useState(() => loadCart(loadOrders()));
  const [complaints, setComplaints] = useState(loadComplaints);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  useEffect(() => save(CART_KEY, cart), [cart]);
  useEffect(() => save(ORDERS_KEY, orders), [orders]);
  useEffect(() => save(COMPLAINTS_KEY, complaints), [complaints]);

  // Keep other open tabs in step.
  useEffect(() => {
    const sync = (e) => {
      if (e.key === CART_KEY || e.key === ORDERS_KEY || e.key === null) {
        const latest = loadOrders();
        setOrders(latest);
        setCart(loadCart(latest));
      }
      if (e.key === COMPLAINTS_KEY || e.key === null) setComplaints(loadComplaints());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const closeToast = useCallback(() => setToast(null), []);
  const showToast = (message) => {
    clearTimeout(timer.current);
    setToast({ message, key: Date.now() });
    timer.current = setTimeout(closeToast, 3000);
  };

  const available = (id) => stockLeft(id, orders);
  const inCart = (id) => cart.find((i) => i.id === id)?.qty ?? 0;

  const setQty = (id, qty) => setCart((c) => cleanCart(c.map((i) => (i.id === id ? { ...i, qty } : i)), orders));
  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const addToCart = (id, qty = 1) => {
    const added = Math.min(qty, available(id) - inCart(id));
    if (added <= 0) return showToast('You already have all of our stock in your cart');
    setCart((c) =>
      cleanCart(
        c.some((i) => i.id === id) ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + added } : i)) : [...c, { id, qty: added }],
        orders,
      ),
    );
    showToast(`${getProduct(id).name}${added > 1 ? ` × ${added}` : ''} added to cart`);
  };

  const totals = useMemo(() => {
    const items = cart.map((i) => ({ ...getProduct(i.id), qty: i.qty }));
    // Add up in cents so decimals stay exact.
    const subtotal = items.reduce((n, i) => n + Math.round(i.price * 100) * i.qty, 0) / 100;
    const delivery = !items.length || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
    return { items, count: cart.reduce((n, i) => n + i.qty, 0), subtotal, delivery, total: subtotal + delivery };
  }, [cart]);

  const placeOrder = (customer) => {
    const order = {
      number: `SQ-${Date.now().toString(36).toUpperCase()}`,
      date: new Date().toISOString(),
      customer,
      items: totals.items.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
    };
    setOrders((o) => [order, ...o]);
    setCart([]);
    return order;
  };

  const addComplaint = (details) => {
    const complaint = { ...details, number: `CP-${Date.now().toString(36).toUpperCase()}`, date: new Date().toISOString(), resolved: false };
    setComplaints((c) => [complaint, ...c]);
    return complaint;
  };
  const toggleComplaint = (number) =>
    setComplaints((all) => all.map((c) => (c.number === number ? { ...c, resolved: !c.resolved } : c)));

  return (
    <StoreContext.Provider
      value={{ ...totals, orders, toast, closeToast, available, inCart, setQty, removeItem, addToCart, placeOrder, complaints, addComplaint, toggleComplaint }}
    >
      {children}
    </StoreContext.Provider>
  );
}
