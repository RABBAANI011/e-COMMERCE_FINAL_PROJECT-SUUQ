// Demo mode: accounts, products, orders and complaints stay in this browser.
// Nothing here is real security. The shared store is in cloud.js.
import { sampleProducts } from '../data/products';
import { load, save } from '../lib/storage';
import { StoreError, buildComplaint, buildOrder } from './order';

export const demo = true;

const KEYS = { products: 'suuqa.products', orders: 'suuqa.orders', complaints: 'suuqa.complaints', users: 'suuqa.users', session: 'suuqa.session' };
const DEMO_ADMIN = { uid: 'demo-admin', name: 'Demo admin', email: 'Demo account', admin: true };

const listeners = new Set();
const notify = () => listeners.forEach((l) => l());
window.addEventListener('storage', notify); // keep other open tabs in step

// Also kept in memory, so the store works where localStorage is blocked.
const memory = {};
const read = (key, fallback) => load(KEYS[key], memory[key] ?? fallback);
const write = (key, value) => {
  memory[key] = value;
  save(KEYS[key], value);
  notify();
};
const list = (key) => {
  const saved = read(key, []);
  return Array.isArray(saved) ? saved.filter(Boolean) : [];
};
const watch = (get, callback) => {
  const run = () => callback(get());
  listeners.add(run);
  run();
  return () => listeners.delete(run);
};

const products = () => (Array.isArray(read('products', null)) ? list('products') : sampleProducts);
const orders = () => list('orders').filter((o) => Array.isArray(o.items)).map((o) => ({ status: 'New', ...o }));
const visible = (items, user) => (user.admin ? items : items.filter((i) => i.uid === user.uid));
const changeStock = (qty, sign) => write('products', products().map((p) => (qty[p.id] ? { ...p, stock: p.stock + sign * qty[p.id] } : p)));

const hash = async (password, salt) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, key, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
};

const currentUser = () => {
  const uid = read('session', null);
  if (uid === DEMO_ADMIN.uid) return DEMO_ADMIN;
  const found = list('users').find((u) => u.uid === uid);
  return found ? { uid, name: found.name, email: found.email, admin: false } : null;
};

export const watchUser = (callback) => watch(currentUser, callback);
export async function signUp({ name, email, password }) {
  if (list('users').some((u) => u.email.toLowerCase() === email.toLowerCase())) throw new StoreError('This email already has an account. Log in instead.');
  const uid = crypto.randomUUID();
  const user = { uid, name, email, date: new Date().toISOString(), password: await hash(password, uid) };
  write('users', [user, ...list('users')]);
  write('session', uid);
}
export async function signIn({ email, password }) {
  const user = list('users').find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== (await hash(password, user.uid))) throw new StoreError('Wrong email or password.');
  write('session', user.uid);
}
export const signInAsDemoAdmin = async () => write('session', DEMO_ADMIN.uid);
export const signOut = async () => write('session', null);
export async function resetPassword() {
  throw new StoreError('Demo mode cannot send email. Create a new account instead.');
}

export const watchProducts = (callback) => watch(products, callback);
export const watchOrders = (user, callback) => watch(() => visible(orders(), user), callback);
export const watchComplaints = (user, callback) => watch(() => visible(list('complaints'), user), callback);
export const watchCustomers = (callback) => watch(() => list('users').map(({ password, ...user }) => user), callback);

export async function placeOrder(request) {
  const order = buildOrder(request, (id) => products().find((p) => p.id === id));
  changeStock(order.qty, -1);
  write('orders', [order, ...orders()]);
  return order;
}
export async function setOrderStatus(number, status) {
  const order = orders().find((o) => o.number === number);
  if (!order || order.status === 'Cancelled') return;
  if (status === 'Cancelled') changeStock(Object.fromEntries(order.items.map((i) => [i.id, i.qty])), 1);
  write('orders', orders().map((o) => (o.number === number ? { ...o, status } : o)));
}
export async function addComplaint(user, details) {
  const complaint = buildComplaint(user, details);
  write('complaints', [complaint, ...list('complaints')]);
  return complaint;
}
export const setComplaintResolved = async (number, resolved) =>
  write('complaints', list('complaints').map((c) => (c.number === number ? { ...c, resolved } : c)));

export const addProducts = async (added) => write('products', [...products(), ...added]);
export const updateProduct = async (id, changes) => write('products', products().map((p) => (p.id === id ? { ...p, ...changes } : p)));
export const deleteProduct = async (id) => write('products', products().filter((p) => p.id !== id));
