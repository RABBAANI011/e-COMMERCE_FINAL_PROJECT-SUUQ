import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import QuantityPicker from '../components/QuantityPicker';
import Totals from '../components/Totals';
import { FREE_DELIVERY_FROM } from '../data/store';
import { money } from '../lib/format';
import { useStore } from '../StoreContext';

export function EmptyCart() {
  return (
    <EmptyState icon="cart" title="Your cart is empty" text="Add something you like and it will show up here.">
      <Link to="/shop" className="btn btn-primary">Browse products</Link>
    </EmptyState>
  );
}

export default function Cart() {
  const { items, subtotal, delivery, total, available, setQty, removeItem } = useStore();
  return (
    <div className="wrap pt-8 sm:pt-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Cart</h1>
      {!items.length ? <EmptyCart /> : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
          <ul className="space-y-4">
            {items.map((i) => (
              <li key={i.id} className="card flex gap-4 p-3 sm:p-4">
                <Link to={`/product/${i.id}`} className="shrink-0"><img src={i.image} alt={i.name} className="size-24 rounded-2xl object-cover sm:size-28" /></Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link to={`/product/${i.id}`} className="font-semibold leading-snug transition hover:text-accent">{i.name}</Link>
                      <p className="text-sm text-stone-600">{money(i.price)} each</p>
                    </div>
                    <button type="button" onClick={() => removeItem(i.id)} aria-label={`Remove ${i.name}`} className="-mt-1 grid size-11 shrink-0 place-items-center rounded-full text-stone-500 transition hover:bg-accent-soft hover:text-accent"><Icon name="trash" /></button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <QuantityPicker label={`Quantity of ${i.name}`} value={i.qty} max={available(i.id)} onChange={(n) => setQty(i.id, n)} />
                    <span className="pr-2 text-lg font-bold">{money(i.price * i.qty)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="card p-6 lg:sticky lg:top-24">
            <h2 className="mb-5 text-xl font-bold">Summary</h2>
            <Totals {...{ subtotal, delivery, total }} />
            {delivery > 0 && <p className="mt-4 rounded-2xl bg-accent-soft px-4 py-3 text-sm text-accent-dark">Add {money(FREE_DELIVERY_FROM - subtotal)} more for free delivery.</p>}
            <Link to="/checkout" className="btn btn-primary mt-6 w-full">Checkout</Link>
            <Link to="/shop" className="btn btn-quiet mt-3 w-full">Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
