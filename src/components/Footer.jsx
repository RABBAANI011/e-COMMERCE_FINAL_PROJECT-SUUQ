import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import { STORE_NAME } from '../data/store';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-100 bg-stone-50">
      <div className="wrap flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-extrabold tracking-tight">{STORE_NAME}</p>
          <p className="mt-1 text-sm text-stone-600">Demo store. No real payments are taken.</p>
        </div>
        <nav className="-mx-3 flex flex-wrap" aria-label="Footer">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/shop?category=${c}`} className="flex min-h-11 items-center px-3 text-stone-600 transition hover:text-accent">{c}</Link>
          ))}
          <Link to="/support" className="flex min-h-11 items-center px-3 text-stone-600 transition hover:text-accent">Support</Link>
          <Link to="/complaints" className="flex min-h-11 items-center px-3 text-stone-600 transition hover:text-accent">Complaints</Link>
        </nav>
      </div>
    </footer>
  );
}
