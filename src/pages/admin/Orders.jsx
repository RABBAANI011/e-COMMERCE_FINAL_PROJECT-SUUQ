import { useState } from 'react';
import FilterBar from '../../components/FilterBar';
import LineItems from '../../components/LineItems';
import Status from '../../components/Status';
import Totals from '../../components/Totals';
import { ORDER_STATUSES } from '../../data/store';
import { dateTime, money } from '../../lib/format';
import { useStore } from '../../StoreContext';

function Order({ order: o }) {
  const { backend, run } = useStore();
  const [busy, setBusy] = useState(false);
  const count = o.items.reduce((n, i) => n + i.qty, 0);
  const setStatus = async (status) => {
    if (status === 'Cancelled' && !window.confirm(`Cancel order ${o.number}? The products go back into stock. This cannot be undone.`)) return;
    setBusy(true);
    await run(backend.setOrderStatus(o.number, status), `Order ${o.number}: ${status}`);
    setBusy(false);
  };
  return (
    <li className="card p-5 sm:p-6" data-testid="admin-order">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{o.number}</h2>
          <p className="text-sm text-stone-600">{dateTime(o.date)}</p>
        </div>
        {o.status === 'Cancelled' ? <Status>Cancelled</Status> : (
          <select aria-label={`Status of order ${o.number}`} value={o.status} disabled={busy} onChange={(e) => setStatus(e.target.value)} className="field w-44">
            {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>
      <div className="mt-4 text-sm wrap-anywhere">
        <p className="font-semibold">{o.customer?.name}</p>
        <p className="text-stone-600">{o.customer?.phone}{o.email && `, ${o.email}`}</p>
        <p className="whitespace-pre-line text-stone-600">{o.customer?.address}</p>
      </div>
      <details className="mt-4 border-t border-stone-200 pt-2">
        <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-3 font-semibold">
          <span>{count} {count === 1 ? 'item' : 'items'}, {o.customer?.payment}</span><span>{money(o.total)}</span>
        </summary>
        <div className="space-y-6 pt-3"><LineItems items={o.items} /><Totals {...o} /></div>
      </details>
    </li>
  );
}

export default function Orders() {
  const { orders } = useStore();
  const [filter, setFilter] = useState('All');
  const shown = orders.filter((o) => filter === 'All' || o.status === filter);
  const options = ['All', ...ORDER_STATUSES].map((s) => ({ id: s, label: s, count: s === 'All' ? orders.length : orders.filter((o) => o.status === s).length }));
  if (!orders.length) return <p className="py-16 text-center text-stone-600">No orders yet.</p>;
  return (
    <>
      <FilterBar label="Status" options={options} value={filter} onChange={setFilter} />
      {shown.length ? (
        <ul className="mt-6 grid gap-4 lg:grid-cols-2 lg:items-start">{shown.map((o) => <Order key={o.number} order={o} />)}</ul>
      ) : (
        <p className="py-16 text-center text-stone-600">No orders with this status.</p>
      )}
    </>
  );
}
