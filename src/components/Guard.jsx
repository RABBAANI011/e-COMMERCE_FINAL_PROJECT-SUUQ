import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../StoreContext';
import EmptyState from './EmptyState';
import Loading from './Loading';

// Pages inside this need a login. Pages inside <Guard admin> also need an admin account.
// This only decides what is shown: with Firebase, firestore.rules protects the data itself.
export default function Guard({ admin }) {
  const { user } = useStore();
  const { pathname, search } = useLocation();
  if (user === undefined) return <Loading />;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(pathname + search)}`} replace />;
  if (admin && !user.admin)
    return (
      <div className="wrap">
        <EmptyState icon="user" title="Admins only" text="This account cannot manage the store.">
          <p className="mb-6 text-sm text-stone-600">Your account ID: <code className="select-all font-semibold text-stone-900 wrap-anywhere">{user.uid}</code></p>
          <Link to="/account" className="btn btn-primary">My account</Link>
        </EmptyState>
      </div>
    );
  return <Outlet />;
}
