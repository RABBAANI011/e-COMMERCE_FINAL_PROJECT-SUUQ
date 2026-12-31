import { money } from '../lib/format';
import { useStore } from '../StoreContext';

export default function LineItems({ items }) {
  const { getProduct } = useStore();
  return (
    <ul className="space-y-4">
      {items.map((i) => (
        <li key={i.id} className="flex items-center gap-4">
          {/* Look the picture up by id, so old orders follow a changed photo */}
          {getProduct(i.id) ? <img src={getProduct(i.id).image} alt="" className="size-16 rounded-2xl object-cover" /> : <span className="size-16 rounded-2xl bg-stone-100" />}
          <div className="min-w-0 flex-1"><p className="font-medium leading-snug">{i.name}</p><p className="text-sm text-stone-600">Qty {i.qty}</p></div>
          <span className="font-semibold">{money(i.price * i.qty)}</span>
        </li>
      ))}
    </ul>
  );
}
