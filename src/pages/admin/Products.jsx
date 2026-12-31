import { Link } from 'react-router-dom';
import { sampleProducts } from '../../data/products';
import { money } from '../../lib/format';
import { useStore } from '../../StoreContext';

export default function Products() {
  const { products, backend, run } = useStore();
  const remove = (p) => {
    if (window.confirm(`Delete ${p.name}? This cannot be undone.`)) run(backend.deleteProduct(p.id), `${p.name} deleted`);
  };
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-stone-600">{products.length} {products.length === 1 ? 'product' : 'products'}</p>
        <Link to="/admin/products/new" className="btn btn-primary">Add product</Link>
      </div>
      {products.length ? (
        <ul className="card divide-y divide-stone-100 px-4 sm:px-5">
          {products.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3" data-testid="admin-product">
              <img src={p.image} alt="" loading="lazy" className="size-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1 basis-40 wrap-anywhere">
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-stone-600">{p.category}, {money(p.price)}, {p.stock ? `${p.stock} in stock` : 'sold out'}</p>
              </div>
              <div className="flex">
                <Link to={`/admin/products/${p.id}`} aria-label={`Edit ${p.name}`} className="flex min-h-11 items-center px-3 font-semibold text-accent hover:text-accent-dark">Edit</Link>
                <button type="button" onClick={() => remove(p)} aria-label={`Delete ${p.name}`} className="min-h-11 px-3 font-medium text-stone-600 hover:text-accent">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-12 text-center">
          <p className="mb-5 text-stone-600">The shop is empty. Add your own products, or start with samples.</p>
          <button type="button" className="btn btn-quiet" onClick={() => run(backend.addProducts(sampleProducts), 'Sample products added')}>Add {sampleProducts.length} sample products</button>
        </div>
      )}
    </>
  );
}
