import { useState } from 'react';
import FilterBar from '../../components/FilterBar';
import Status from '../../components/Status';
import { dateTime } from '../../lib/format';
import { useStore } from '../../StoreContext';

const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'open', label: 'Open', test: (c) => !c.resolved },
  { id: 'resolved', label: 'Resolved', test: (c) => c.resolved },
];

function Complaint({ complaint: c }) {
  const { backend, run } = useStore();
  return (
    <li className="card p-5 sm:p-6" data-testid="complaint">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{c.topic}</h2>
        <Status>{c.resolved ? 'Resolved' : 'Open'}</Status>
      </div>
      <p className="mt-1 text-sm text-stone-600">{c.number}, {dateTime(c.date)}</p>
      <p className="mt-4 whitespace-pre-line wrap-anywhere">{c.message}</p>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-stone-200 pt-4">
        <div className="min-w-0 text-sm wrap-anywhere">
          <p className="font-semibold">{c.name}</p>
          <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="inline-flex min-h-11 items-center text-stone-600 hover:text-accent">{c.phone}</a>
          {c.order && <p>Order {c.order}</p>}
        </div>
        <button type="button" className="btn btn-quiet" onClick={() => run(backend.setComplaintResolved(c.number, !c.resolved))}>{c.resolved ? 'Reopen' : 'Mark as resolved'}</button>
      </div>
    </li>
  );
}

export default function Complaints() {
  const { complaints } = useStore();
  const [filter, setFilter] = useState('all');
  const shown = complaints.filter(FILTERS.find((f) => f.id === filter).test);
  if (!complaints.length) return <p className="py-16 text-center text-stone-600">No complaints yet.</p>;
  return (
    <>
      <FilterBar label="Status" options={FILTERS.map((f) => ({ ...f, count: complaints.filter(f.test).length }))} value={filter} onChange={setFilter} />
      {shown.length ? (
        <ul className="mt-6 max-w-3xl space-y-4">{shown.map((c) => <Complaint key={c.number} complaint={c} />)}</ul>
      ) : (
        <p className="py-16 text-center text-stone-600">No {filter} complaints.</p>
      )}
    </>
  );
}
