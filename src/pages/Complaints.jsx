import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import { useStore } from '../StoreContext';

const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'open', label: 'Open', test: (c) => !c.resolved },
  { id: 'resolved', label: 'Resolved', test: (c) => c.resolved },
];

function Complaint({ complaint: c, hasOrder, onToggle }) {
  return (
    <li className="card p-5 sm:p-6" data-testid="complaint">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{c.topic}</h2>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${c.resolved ? 'bg-stone-100 text-stone-700' : 'bg-accent-soft text-accent-dark'}`}>{c.resolved ? 'Resolved' : 'Open'}</span>
      </div>
      <p className="mt-1 text-sm text-stone-600">{c.number}, {new Date(c.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</p>
      <p className="mt-4 whitespace-pre-line wrap-anywhere">{c.message}</p>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-stone-200 pt-4">
        <div className="min-w-0 text-sm wrap-anywhere">
          <p className="font-semibold">{c.name}</p>
          <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-11 items-center text-stone-600 hover:text-accent">{c.phone}</a>
          {c.order && <p>{hasOrder ? <Link to={`/order/${c.order}`} className="inline-flex min-h-11 items-center font-semibold text-accent hover:text-accent-dark">Order {c.order}</Link> : `Order ${c.order}`}</p>}
        </div>
        <button type="button" className="btn btn-quiet" onClick={onToggle}>{c.resolved ? 'Reopen' : 'Mark as resolved'}</button>
      </div>
    </li>
  );
}

export default function Complaints() {
  const { complaints, orders, toggleComplaint } = useStore();
  const [filter, setFilter] = useState('all');
  const shown = complaints.filter(FILTERS.find((f) => f.id === filter).test);

  return (
    <div className="wrap max-w-3xl pt-8 sm:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Customer complaints</h1>
        {complaints.length > 0 && <Link to="/support" className="btn btn-primary">New complaint</Link>}
      </div>
      <p className="mt-3 text-stone-600">This demo shows only complaints sent from this browser.</p>
      {!complaints.length ? (
        <EmptyState icon="message" title="No complaints yet" text="Complaints sent from the support page appear here.">
          <Link to="/support" className="btn btn-primary">Go to support</Link>
        </EmptyState>
      ) : (
        <>
          <div className="mb-6 mt-6 flex flex-wrap gap-2" role="group" aria-label="Status">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}
                className={`min-h-11 rounded-full px-4 font-medium transition ${f.id === filter ? 'bg-accent text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}>
                {f.label} ({complaints.filter(f.test).length})
              </button>
            ))}
          </div>
          {shown.length ? (
            <ul className="space-y-4">
              {shown.map((c) => <Complaint key={c.number} complaint={c} hasOrder={orders.some((o) => o.number === c.order)} onToggle={() => toggleComplaint(c.number)} />)}
            </ul>
          ) : (
            <p className="py-16 text-center text-stone-600">No {filter} complaints.</p>
          )}
        </>
      )}
    </div>
  );
}
