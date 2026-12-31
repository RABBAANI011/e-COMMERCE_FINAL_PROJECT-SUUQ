import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { totalsOf } from './backend/order';
import { load, save } from './lib/storage';

const CART_KEY = 'suuqa.cart';
const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

const loadCart = () => {
  const saved = load(CART_KEY, []);
  return Array.isArray(saved) ? saved.filter((i) => i && Number.isInteger(i.qty) && i.qty > 0) : [];
};

// `backend` is backend/local.js (demo) or backend/cloud.js (Firebase). Both offer the same functions.
export function StoreProvider({ backend, children }) {
  // undefined or null means still loading; a signed-out user is `null` once loaded.
  const [user, setUser] = useState(undefined);
  const [products, setProducts] = useState(null);
  const [orders, setOrders] = useState(null);
  const [complaints, setComplaints] = useState(null);
  const [customers, setCustomers] = useState(null);
  const [failed, setFailed] = useState(false);
  const [savedCart, setCart] = useState(loadCart);
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const onError = useCallback((e) => {
    console.error(e);
    setFailed(true);
  }, []);

  useEffect(() => backend.watchUser(setUser, onError), [backend, onError]);
  useEffect(() => backend.watchProducts(setProducts, onError), [backend, onError]);

  const { uid, admin } = user ?? {};
  useEffect(() => {
    setOrders(null);
    setComplaints(null);
    setCustomers(null);
    if (!uid) return;
    const stops = [backend.watchOrders({ uid, admin }, setOrders, onError), backend.watchComplaints({ uid, admin }, setComplaints, onError)];
    if (admin) stops.push(backend.watchCustomers(setCustomers, onError));
    return () => stops.forEach((stop) => stop());
  }, [backend, uid, admin, onError]);

  useEffect(() => save(CART_KEY, savedCart), [savedCart]);
  useEffect(() => {
    const sync = (e) => (e.key === CART_KEY || e.key === null) && setCart(loadCart());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const closeToast = useCallback(() => setToast(null), []);
  const showToast = (message, cartLink = false) => {
    clearTimeout(timer.current);
    setToast({ message, cartLink, key: Date.now() });
    timer.current = setTimeout(closeToast, 3000);
  };

  const getProduct = (id) => products?.find((p) => p.id === id);
  const available = (id) => getProduct(id)?.stock ?? 0;

  // Leave out products that are gone and never exceed the stock.
  const cart = useMemo(
    () =>
      savedCart.flatMap((i) => {
        const product = products?.find((p) => p.id === i.id);
        const qty = Math.min(i.qty, product?.stock ?? 0);
        return qty > 0 ? [{ ...product, qty }] : [];
      }),
    [savedCart, products],
  );
  const totals = useMemo(() => totalsOf(cart), [cart]);
  const inCart = (id) => cart.find((i) => i.id === id)?.qty ?? 0;

  const putInCart = (id, qty) => setCart((c) => (c.some((i) => i.id === id) ? c.map((i) => (i.id === id ? { id, qty } : i)) : [...c, { id, qty }]));
  const removeItem = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const addToCart = (id, qty = 1) => {
    const added = Math.min(qty, available(id) - inCart(id));
    if (added <= 0) return showToast('You already have all of our stock in your cart', true);
    putInCart(id, inCart(id) + added);
    showToast(`${getProduct(id).name}${added > 1 ? ` × ${added}` : ''} added to cart`, true);
  };

  const placeOrder = async (customer) => {
    const order = await backend.placeOrder({ user, customer, cart: cart.map(({ id, qty }) => ({ id, qty })), expectedTotal: totals.total });
    setCart([]);
    return order;
  };
  const addComplaint = (details) => backend.addComplaint(user, details);

  // For admin buttons: do it, then say how it went.
  const run = async (work, done) => {
    try {
      await work;
      if (done) showToast(done);
      return true;
    } catch (e) {
      showToast(e.message);
      return false;
    }
  };

  return (
    <StoreContext.Provider
      value={{
        backend, user, products, orders, complaints, customers, failed,
        items: cart, count: cart.reduce((n, i) => n + i.qty, 0), ...totals,
        toast, closeToast, getProduct, available, inCart, setQty: putInCart, removeItem, addToCart, placeOrder, addComplaint, run,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
