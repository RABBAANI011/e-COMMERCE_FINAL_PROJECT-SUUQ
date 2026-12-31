import { money } from '../../lib/format';
import { useStore } from '../../StoreContext';

export default function Customers() {
  const { customers, orders } = useStore();
  if (!customers.length) return <p className="py-16 text-center text-stone-600">No customer accounts yet.</p>;
  return (
    <ul className="card divide-y divide-stone-100 px-5">
      {customers.map((c) => {
        const theirs = orders.filter((o) => o.uid === c.uid && o.status !== 'Cancelled');
        const spent = theirs.reduce((n, o) => n + Math.round(o.total * 100), 0) / 100;
        return (
          <li key={c.uid} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4" data-testid="customer">
            <div className="min-w-0 wrap-anywhere">
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-stone-600">{c.email}</p>
            </div>
            <p className="text-sm text-stone-600">Joined {new Date(c.date).toLocaleDateString('en-US', { dateStyle: 'medium' })}. {theirs.length} {theirs.length === 1 ? 'order' : 'orders'}, {money(spent)}</p>
          </li>
        );
      })}
    </ul>
  );
}
