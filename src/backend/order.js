import { DELIVERY_FEE, FREE_DELIVERY_FROM } from '../data/store';

// Errors of this kind carry a message that can be shown to the customer as it is.
export class StoreError extends Error {}

const suffix = () => Math.random().toString(36).slice(2, 5).padEnd(3, '0');
export const newNumber = (prefix) => `${prefix}-${`${Date.now().toString(36)}${suffix()}`.toUpperCase()}`;

export function totalsOf(items) {
  // Add up in cents so decimals stay exact.
  const subtotal = items.reduce((n, i) => n + Math.round(i.price * 100) * i.qty, 0) / 100;
  const delivery = !items.length || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

// Build an order from the latest product data, so the stock and prices are right
// even if they changed while the customer was filling in the form.
export function buildOrder({ user, customer, cart, expectedTotal }, findProduct) {
  const items = cart.map(({ id, qty }) => {
    const product = findProduct(id);
    if (!product || product.stock < qty) throw new StoreError(`${product?.name ?? 'A product'} is no longer available in that quantity. Check your cart.`);
    return { id, name: product.name, price: product.price, qty };
  });
  const totals = totalsOf(items);
  if (totals.total !== expectedTotal) throw new StoreError('A price has changed. Check the new total and order again.');
  return {
    number: newNumber('SQ'),
    uid: user.uid,
    email: user.email,
    date: new Date().toISOString(),
    status: 'New',
    customer,
    items,
    qty: Object.fromEntries(items.map((i) => [i.id, i.qty])), // firestore.rules checks the stock against this
    ...totals,
  };
}

export const buildComplaint = (user, details) => ({
  ...details,
  number: newNumber('CP'),
  uid: user.uid,
  date: new Date().toISOString(),
  resolved: false,
});
