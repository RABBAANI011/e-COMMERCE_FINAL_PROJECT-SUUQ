import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import Status from '../components/Status';
import { dateTime, money } from '../lib/format';
import { useStore } from '../StoreContext';

export default function Account() {
  const { user, orders, complaints, backend, run } = useStore();
  if (!orders || !complaints) return <Loading />;
  return (
    <div className="wrap max-w-3xl pt-8 sm:pt-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 wrap-anywhere">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{user.name}</h1>
          <p className="mt-2 text-stone-600">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {user.admin && <Link to="/admin" className="btn btn-primary">Manage store</Link>}
          <button type="button" className="btn btn-quiet" onClick={() => run(backend.signOut())}>Log out</button>
        </div>
      </div>

      {!user.admin && (
        <>
          <h2 className="mb-4 mt-10 text-2xl font-bold">My orders</h2>
          {orders.length ? (
            <ul className="space-y-3">
              {orders.map((o) => (
                <li key={o.number}>
                  <Link to={`/order/${o.number}`} className="card flex flex-wrap items-center justify-between gap-3 p-5 transition hover:shadow-lift">
                    <span><span className="block font-semibold">{o.number}</span><span className="text-sm text-stone-600">{dateTime(o.date)}</span></span>
                    <span className="flex items-center gap-4"><Status>{o.status}</Status><span className="font-bold">{money(o.total)}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-stone-600">No orders yet. <Link to="/shop" className="font-semibold text-accent hover:text-accent-dark">Browse products</Link></p>
          )}

          <h2 className="mb-4 mt-10 text-2xl font-bold">My complaints</h2>
          {complaints.length ? (
            <ul className="space-y-3">
              {complaints.map((c) => (
                <li key={c.number} className="card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span><span className="block font-semibold">{c.topic}</span><span className="text-sm text-stone-600">{c.number}, {dateTime(c.date)}</span></span>
                    <Status>{c.resolved ? 'Resolved' : 'Open'}</Status>
                  </div>
                  <p className="mt-3 whitespace-pre-line wrap-anywhere">{c.message}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-stone-600">No complaints. <Link to="/support" className="font-semibold text-accent hover:text-accent-dark">Contact support</Link></p>
          )}
        </>
      )}
    </div>
  );
}
