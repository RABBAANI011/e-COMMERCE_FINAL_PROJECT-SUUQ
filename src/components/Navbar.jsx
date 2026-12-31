import { Link, NavLink } from 'react-router-dom';
import { STORE_NAME } from '../data/store';
import { useStore } from '../StoreContext';
import Icon from './Icon';

const link = ({ isActive }) =>
  `flex min-h-11 items-center rounded-full px-2 font-medium transition sm:px-4 ${isActive ? 'text-accent' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'}`;

export default function Navbar() {
  const { count, user } = useStore();
  return (
    <header className="sticky top-0 z-30 border-b border-stone-100 bg-white/90 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">{STORE_NAME}</Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={(s) => `${link(s)} max-[479px]:hidden`}>Home</NavLink>
          <NavLink to="/shop" className={link}>Shop</NavLink>
          {user?.admin ? <NavLink to="/admin" className={link}>Admin</NavLink> : <NavLink to="/support" className={link}>Support</NavLink>}
          <NavLink
            to={user ? '/account' : '/login'}
            aria-label={user ? 'My account' : 'Log in'}
            className={({ isActive }) => `ml-1 flex h-11 min-w-11 items-center justify-center gap-2 rounded-full font-medium transition sm:px-4 ${isActive ? 'text-accent' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'}`}
          >
            <Icon name="user" /><span className="max-w-32 truncate max-sm:hidden">{user ? user.name.split(' ')[0] : 'Log in'}</span>
          </NavLink>
          <Link
            to="/cart"
            aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="relative ml-1 grid size-11 place-items-center rounded-full bg-stone-100 transition hover:bg-stone-200"
          >
            <Icon name="cart" />
            {count > 0 && (
              <span data-testid="cart-count" className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  );
}
