import { Link } from 'react-router-dom';
import { useStore } from '../StoreContext';

export default function Toast() {
  const { toast, closeToast } = useStore();
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-40 flex justify-center">
      {toast && (
        <div key={toast.key} className="toast pointer-events-auto flex items-center gap-4 rounded-full bg-stone-900 py-2 pl-6 pr-2 text-white shadow-lift">
          <span className="text-sm font-medium">{toast.message}</span>
          <Link to="/cart" onClick={closeToast} className="flex min-h-10 shrink-0 items-center rounded-full bg-white px-4 text-sm font-semibold text-stone-900 transition hover:bg-stone-200">View cart</Link>
        </div>
      )}
    </div>
  );
}
