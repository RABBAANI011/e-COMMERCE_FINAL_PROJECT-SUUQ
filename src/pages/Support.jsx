import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Field from '../components/Field';
import Icon from '../components/Icon';
import { COMPLAINT_TOPICS } from '../data/store';
import { money } from '../lib/format';
import { validateComplaint } from '../lib/validate';
import { useStore } from '../StoreContext';

const EMPTY = { name: '', phone: '', topic: '', order: '', message: '' };

export default function Support() {
  const { orders, addComplaint } = useStore();
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => {
    // Opened from an order: fill in what we already know.
    const order = orders.find((o) => o.number === params.get('order'));
    return order ? { ...EMPTY, order: order.number, name: order.customer?.name ?? '', phone: order.customer?.phone ?? '' } : EMPTY;
  });
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(null);
  const sentHeading = useRef();
  const errors = tried ? validateComplaint(form) : {};
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  useEffect(() => {
    if (!sent) return;
    window.scrollTo(0, 0);
    sentHeading.current.focus({ preventScroll: true });
  }, [sent]);

  const submit = (e) => {
    e.preventDefault();
    const first = Object.keys(validateComplaint(form))[0];
    if (first) {
      setTried(true);
      e.currentTarget.elements[first].focus();
      return;
    }
    setSent(addComplaint({ ...form, name: form.name.trim(), phone: form.phone.trim(), message: form.message.trim() }));
    setForm(EMPTY);
    setTried(false);
  };

  if (sent)
    return (
      <div className="wrap max-w-2xl pt-10 text-center sm:pt-16">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-accent text-white"><Icon name="check" className="size-10" /></span>
        <h1 ref={sentHeading} tabIndex={-1} className="mt-6 text-3xl font-extrabold outline-none sm:text-4xl">We have your complaint</h1>
        <p className="mt-4 text-lg text-stone-600">Complaint number <strong data-testid="complaint-number" className="whitespace-nowrap text-stone-900">{sent.number}</strong></p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/complaints" className="btn btn-primary">View complaints</Link>
          <button type="button" className="btn btn-quiet" onClick={() => setSent(null)}>Send another</button>
        </div>
      </div>
    );

  return (
    <div className="wrap max-w-2xl pt-8 sm:pt-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Support</h1>
      <p className="mt-3 text-stone-600">Something wrong with an order or a product? Tell us what happened.</p>
      <form onSubmit={submit} noValidate className="card mt-8 space-y-5 p-5 sm:p-8">
        <Field id="name" label="Full name" autoComplete="name" value={form.name} onChange={change} error={errors.name} />
        <Field id="phone" label="Phone number" type="tel" autoComplete="tel" placeholder="+252 61 555 0100" value={form.phone} onChange={change} error={errors.phone} />
        <Field id="topic" label="What is it about?" as="select" value={form.topic} onChange={change} error={errors.topic}>
          <option value="">Choose a topic</option>
          {COMPLAINT_TOPICS.map((t) => <option key={t}>{t}</option>)}
        </Field>
        {orders.length > 0 && (
          <Field id="order" label="Order (optional)" as="select" value={form.order} onChange={change}>
            <option value="">Not about an order</option>
            {orders.map((o) => <option key={o.number} value={o.number}>{o.number}, {money(o.total)}</option>)}
          </Field>
        )}
        <Field id="message" label="Your complaint" as="textarea" rows={5} maxLength={1000} style={{ paddingBlock: 12 }} value={form.message} onChange={change} error={errors.message} />
        <button type="submit" className="btn btn-primary w-full">Send complaint</button>
      </form>
      <p className="mt-6 text-center"><Link to="/complaints" className="inline-flex min-h-11 items-center font-semibold text-accent hover:text-accent-dark">View complaints already sent</Link></p>
    </div>
  );
}
