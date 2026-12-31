import { Link } from 'react-router-dom';
import { money } from '../lib/format';
import { useStore } from '../StoreContext';
import Icon from './Icon';
import Rating from './Rating';

export default function ProductCard({ product }) {
  const { addToCart, available } = useStore();
  const soldOut = available(product.id) === 0;
  return (
    <article className="card group relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="overflow-hidden bg-[#f4f4f2]">
        <img src={product.image} alt="" loading="lazy" width="400" height="400" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4 sm:p-5">
        <h3 className="font-semibold leading-snug">
          {/* The link covers the whole card */}
          <Link to={`/product/${product.id}`} className="after:absolute after:inset-0 after:rounded-3xl">{product.name}</Link>
        </h3>
        <Rating value={product.rating} />
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-lg font-bold">{soldOut ? <span className="text-base text-stone-500">Sold out</span> : money(product.price)}</span>
          <button
            type="button"
            disabled={soldOut}
            onClick={() => addToCart(product.id)}
            aria-label={`Add ${product.name} to cart`}
            className="relative z-10 grid size-11 place-items-center rounded-full bg-accent-soft text-accent transition enabled:hover:bg-accent enabled:hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400"
          >
            <Icon name="plus" />
          </button>
        </div>
      </div>
    </article>
  );
}
