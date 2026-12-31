import { useEffect, useState } from 'react';
import { useStore } from '../StoreContext';

export default function Loading() {
  const { failed } = useStore();
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 8000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <p role="status" className="wrap py-32 text-center text-stone-600">
      {failed ? 'The store could not load its data. Reload the page to try again.' : slow ? 'Still connecting. Check your internet.' : 'Loading…'}
    </p>
  );
}
