import { Link, useLocation, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import LineItems from '../components/LineItems';
import Loading from '../components/Loading';
import Totals from '../components/Totals';
import { useStore } from '../StoreContext';

export default function OrderConfirmation() {
  const { number } = useParams();
  const { state } = useLocation();
  const { orders } = useStore();
  // Just placed: show it at once, before the order list has caught up.
  const order = orders?.find((o) => o.number === number) ?? (state?.order?.number === number ? state.order : null);
  if (!order && !orders) return <Loading />;

  if (!order)
    return (
      <div className="wrap">
        <EmptyState icon="search" title="Order not found" text="This order is not in your account.">
          <Link to="/shop" className="btn btn-primary">Go to shop</Link>
        </EmptyState>
      </div>
    );

  const { customer } = order;
  const details = [
    ['Status', order.status],
    ['Date', new Date(order.date).toLocaleDateString('en-US', { dateStyle: 'long' })],
    ['Name', customer.name], ['Phone', customer.phone], ['Address', customer.address], ['Payment', customer.payment],
  ];
  return (
    <div className="wrap max-w-3xl pt-10 sm:pt-16">
      <div className="text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-accent text-white"><Icon name="check" className="size-10" /></span>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl">Thank you for your order</h1>
        <p className="mt-4 text-lg text-stone-600">Order number <strong data-testid="order-number" className="whitespace-nowrap text-stone-900">{order.number}</strong></p>
      </div>
      <div className="card mt-10 grid gap-8 p-5 sm:p-8 md:grid-cols-2">
        <section>
          <h2 className="mb-5 text-xl font-bold">Summary</h2>
          <LineItems items={order.items} />
          <div className="mt-6 border-t border-stone-200 pt-5"><Totals {...order} /></div>
        </section>
        <section>
          <h2 className="mb-5 text-xl font-bold">Delivery</h2>
          <dl className="space-y-4">
            {details.map(([k, v]) => <div key={k}><dt className="text-sm text-stone-600">{k}</dt><dd className="whitespace-pre-line font-medium wrap-anywhere">{v}</dd></div>)}
          </dl>
        </section>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
        <Link to={`/support?order=${order.number}`} className="btn btn-quiet">Report a problem</Link>
      </div>
    </div>
  );
}
