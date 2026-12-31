import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import Icon from '../components/Icon';
import ProductGrid from '../components/ProductGrid';
import { CATEGORIES } from '../data/products';
import { useStore } from '../StoreContext';

export default function Shop() {
  const { products } = useStore();
  // Filters live in the URL, so refresh, back and shared links keep them.
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = CATEGORIES.includes(params.get('category')) ? params.get('category') : 'All';
  const sort = params.get('sort') ?? '';

  const update = (key, value) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      value ? next.set(key, value) : next.delete(key);
      return next;
    }, { replace: true });

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = products.filter((p) => {
    const text = `${p.name} ${p.category} ${p.description}`.toLowerCase();
    return (category === 'All' || p.category === category) && words.every((w) => text.includes(w));
  });
  if (sort === 'low') results.sort((a, b) => a.price - b.price);
  if (sort === 'high') results.sort((a, b) => b.price - a.price);

  return (
    <div className="wrap pt-8 sm:pt-12">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Shop</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-stone-500" />
          <input id="search" type="search" aria-label="Search products" placeholder="Search products" value={q} onChange={(e) => update('q', e.target.value)} className="field pl-12" />
        </div>
        <select id="sort" aria-label="Sort by price" value={sort} onChange={(e) => update('sort', e.target.value)} className="field sm:w-56">
          <option value="">Sort by price</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Category">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => update('category', c === 'All' ? '' : c)}
            className={`min-h-11 rounded-full px-4 font-medium transition ${c === category ? 'bg-accent text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'}`}>{c}</button>
        ))}
      </div>
      <p className="mb-5 mt-6 text-stone-600" role="status">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
      {results.length ? (
        <ProductGrid items={results} />
      ) : (
        <EmptyState icon="search" title="No products found" text="Try another word or a different category.">
          <button type="button" className="btn btn-primary" onClick={() => setParams({})}>Clear filters</button>
        </EmptyState>
      )}
    </div>
  );
}
