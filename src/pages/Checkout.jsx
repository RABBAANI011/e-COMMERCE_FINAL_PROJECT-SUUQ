import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LineItems from '../components/LineItems';
import Totals from '../components/Totals';
import { validateCheckout } from '../lib/validate';
import { useStore } from '../StoreContext';
import { EmptyCart } from './Cart';

const PAYMENTS = [
  { id: 'cash', label: 'Cash on delivery', hint: 'Pay when your order arrives.' },
  { id: 'mobile', label: 'Mobile money', hint: 'Demo only. You will not be charged.' },
];

function Field({ id, label, error, as: Tag = 'input', ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">{label}</label>
      <Tag id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={`field ${error ? 'border-accent' : ''}`} {...rest} />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-accent">{error}</p>}
    </div>
  );
}

export default function Checkout() {
  const { items, subtotal, delivery, total, placeOrder } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: '' });
  const [tried, setTried] = useState(false);
  const errors = tried ? validateCheckout(form) : {};
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const found = validateCheckout(form);
    const first = Object.keys(found)[0];
    if (first) {
      setTried(true);
      e.currentTarget.elements[first === 'payment' ? 'payment-cash' : first].focus();
      return;
    }
    const order = placeOrder({ name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), payment: PAYMENTS.find((p) => p.id === form.payment).label });
    navigate(`/order/${order.number}`, { replace: true });
  };

  return (
    <div className="wrap pt-8 sm:pt-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Checkout</h1>
      {!items.length ? <EmptyCart /> : (
        <form onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div className="card space-y-5 p-5 sm:p-8">
            <h2 className="text-xl font-bold">Delivery details</h2>
            <Field id="name" label="Full name" autoComplete="name" value={form.name} onChange={change} error={errors.name} />
            <Field id="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="+252 61 555 0100" value={form.phone} onChange={change} error={errors.phone} />
            <Field id="address" label="Address" as="textarea" rows={3} autoComplete="street-address" placeholder="Street, area, city" style={{ paddingBlock: 12 }} value={form.address} onChange={change} error={errors.address} />
            <fieldset aria-describedby={errors.payment ? 'payment-error' : undefined}>
              <legend className="mb-3 pt-2 text-xl font-bold">Payment</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENTS.map((p) => (
                  <label key={p.id} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-stone-300 p-4 transition hover:border-stone-400 has-checked:border-accent has-checked:bg-accent-soft">
                    <input type="radio" id={`payment-${p.id}`} name="payment" value={p.id} checked={form.payment === p.id} onChange={change} className="mt-0.5 size-5 accent-accent" />
                    <span><span className="block font-semibold">{p.label}</span><span className="text-sm text-stone-600">{p.hint}</span></span>
                  </label>
                ))}
              </div>
              {errors.payment && <p id="payment-error" className="mt-2 text-sm font-medium text-accent">{errors.payment}</p>}
            </fieldset>
          </div>
          <aside className="card p-6 lg:sticky lg:top-24">
            <h2 className="mb-5 text-xl font-bold">Your order</h2>
            <LineItems items={items} />
            <div className="mt-6 border-t border-stone-200 pt-5"><Totals {...{ subtotal, delivery, total }} /></div>
            <button type="submit" className="btn btn-primary mt-6 w-full">Place order</button>
          </aside>
        </form>
      )}
    </div>
  );
}
