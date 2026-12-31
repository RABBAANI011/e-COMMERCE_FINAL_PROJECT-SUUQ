import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductGrid from '../components/ProductGrid';
import { CATEGORIES } from '../data/products';
import { FREE_DELIVERY_FROM } from '../data/store';
import { money } from '../lib/format';
import { useStore } from '../StoreContext';

export default function Home() {
  const { products } = useStore();
  const featured = products.filter((p) => p.featured);
  return (
    <>
      <section className="wrap pt-4 sm:pt-6">
        <div className="grid overflow-hidden rounded-[2rem] bg-accent text-white md:grid-cols-2">
          <div className="flex flex-col items-start justify-center px-6 py-10 sm:p-12 lg:p-16">
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">Good things for every day</h1>
            <p className="mt-4 max-w-sm text-lg text-white/90">Electronics, fashion, home and beauty. Free delivery on orders from {money(FREE_DELIVERY_FROM).replace('.00', '')}.</p>
            <Link to="/shop" className="btn mt-7 bg-white text-accent hover:bg-accent-soft">Shop now <Icon name="arrow" /></Link>
          </div>
          <img src="hero.jpg" alt="White and tan leather sneakers against an orange wall" className="h-72 w-full object-cover sm:h-96 md:h-full md:max-h-[34rem]" />
        </div>
      </section>

      {products.length > 0 && <section className="wrap mt-16">
        <h2 className="text-2xl font-bold sm:text-3xl">Shop by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const items = products.filter((p) => p.category === c);
            if (!items.length) return null;
            return (
              <Link key={c} to={`/shop?category=${c}`} className="card group flex items-center gap-3 p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:gap-4">
                <img src={items.at(-1).image} alt="" className="size-14 rounded-2xl sm:size-20" />
                <span className="min-w-0"><span className="block text-sm font-semibold transition group-hover:text-accent sm:text-base">{c}</span><span className="text-sm text-stone-600">{items.length} items</span></span>
              </Link>
            );
          })}
        </div>
      </section>}

      {featured.length > 0 && <section className="wrap mt-16">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold sm:text-3xl">Featured products</h2>
          <Link to="/shop" className="flex min-h-11 shrink-0 items-center gap-1.5 font-semibold text-accent hover:text-accent-dark">View all <Icon name="arrow" className="size-4" /></Link>
        </div>
        <ProductGrid items={featured} />
      </section>}
    </>
  );
}
