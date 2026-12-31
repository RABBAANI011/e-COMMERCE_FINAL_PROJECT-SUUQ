import { NavLink, Outlet } from 'react-router-dom';
import Loading from '../../components/Loading';
import { useStore } from '../../StoreContext';

const tab = ({ isActive }) =>
  `flex min-h-11 shrink-0 items-center rounded-full px-4 font-medium transition ${isActive ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'}`;

export default function AdminLayout() {
  const { orders, complaints, customers, backend } = useStore();
  return (
    <div className="wrap pt-8 sm:pt-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Manage store</h1>
      {backend.demo && <p className="mt-3 text-stone-600">Demo mode: you see only what was done in this browser.</p>}
      <nav className="-mx-1 mb-8 mt-6 flex flex-wrap gap-1 border-b border-stone-200 pb-3" aria-label="Admin">
        <NavLink to="/admin" end className={tab}>Overview</NavLink>
        <NavLink to="/admin/orders" className={tab}>Orders</NavLink>
        <NavLink to="/admin/products" className={tab}>Products</NavLink>
        <NavLink to="/admin/customers" className={tab}>Customers</NavLink>
        <NavLink to="/admin/complaints" className={tab}>Complaints</NavLink>
      </nav>
      {orders && complaints && customers ? <Outlet /> : <Loading />}
    </div>
  );
}
