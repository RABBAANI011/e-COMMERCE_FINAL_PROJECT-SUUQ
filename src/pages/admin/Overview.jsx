import { Link } from 'react-router-dom';
import { money } from '../../lib/format';
import { useStore } from '../../StoreContext';

export default function Overview() {
  const { orders, products, customers, complaints } = useStore();
  const sales = orders.filter((o) => o.status !== 'Cancelled').reduce((n, o) => n + Math.round(o.total * 100), 0) / 100;
  const low = products.filter((p) => p.stock <= 5).sort((a, b) => a.stock - b.stock);
  const stats = [
    { label: 'Total of all orders', value: money(sales), to: '/admin/orders' },
    { label: 'Orders to handle', value: orders.filter((o) => ['New', 'Preparing'].includes(o.status)).length, to: '/admin/orders' },
    { label: 'Open complaints', value: complaints.filter((c) => !c.resolved).length, to: '/admin/complaints' },
    { label: 'Customers', value: customers.length, to: '/admin/customers' },
  ];
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link to={s.to} className="card flex h-full flex-col justify-between gap-2 p-5 transition hover:shadow-lift">
              <span className="text-sm text-stone-600">{s.label}</span>
              <span className="text-2xl font-extrabold sm:text-3xl">{s.value}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 mt-10 text-2xl font-bold">Low stock</h2>
      {low.length ? (
        <ul className="card divide-y divide-stone-100 px-5">
          {low.map((p) => (
            <li key={p.id} className="flex items-center gap-4 py-3">
              <img src={p.image} alt="" className="size-12 rounded-xl object-cover" />
              <span className="min-w-0 flex-1 font-medium">{p.name}</span>
              <span className="text-stone-600">{p.stock ? `${p.stock} left` : 'Sold out'}</span>
              <Link to={`/admin/products/${p.id}`} className="flex min-h-11 items-center font-semibold text-accent hover:text-accent-dark" aria-label={`Edit ${p.name}`}>Edit</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-stone-600">Every product has more than 5 in stock.</p>
      )}
    </>
  );
}
