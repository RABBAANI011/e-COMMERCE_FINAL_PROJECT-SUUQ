import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductGrid from '../components/ProductGrid';
import QuantityPicker from '../components/QuantityPicker';
import Rating from '../components/Rating';
import { getProduct, products } from '../data/products';
import { money } from '../lib/format';
import { useStore } from '../StoreContext';
import NotFound from './NotFound';

export default function ProductDetails() {
  const product = getProduct(useParams().id);
  // The key resets the quantity when you move to another product.
  return product ? <Details key={product.id} product={product} /> : <NotFound />;
}

function Details({ product }) {
  const { addToCart, available, inCart } = useStore();
  const [qty, setQty] = useState(1);
  const stock = available(product.id);
  const canAdd = stock - inCart(product.id);
  const shown = Math.max(1, Math.min(qty, canAdd));

  // Same category first, then the best rated of the rest.
  const others = products.filter((p) => p.id !== product.id);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category).sort((a, b) => b.rating - a.rating),
  ].slice(0, 4);

  return (
    <div className="wrap pt-6 sm:pt-10">
      <Link to={`/shop?category=${product.category}`} className="inline-flex min-h-11 items-center gap-2 font-medium text-stone-600 transition hover:text-accent">
        <Icon name="back" className="size-4" /> {product.category}
      </Link>
      <div className="mt-3 grid gap-8 md:grid-cols-2 md:items-center lg:gap-16">
        <img src={product.image} alt={product.name} className="aspect-square w-full rounded-[2rem]" />
        <div>
          <h1 className="text-3xl font-extrabold sm:text-5xl">{product.name}</h1>
          <div className="mt-3"><Rating value={product.rating} /></div>
          <p className="mt-5 text-3xl font-bold">{money(product.price)}</p>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-stone-600">{product.description}</p>
          <p className={`mt-5 font-medium ${stock > 0 && stock <= 5 ? 'text-accent' : 'text-stone-600'}`}>
            {stock === 0 ? 'Sold out' : stock <= 5 ? `Only ${stock} left` : `${stock} in stock`}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityPicker label="Quantity" value={shown} max={canAdd} onChange={setQty} />
            <button type="button" className="btn btn-primary flex-1 sm:flex-none sm:px-10" disabled={canAdd <= 0} onClick={() => { addToCart(product.id, shown); setQty(1); }}>
              <Icon name="cart" /> Add to cart
            </button>
          </div>
          {stock > 0 && canAdd <= 0 && <p className="mt-3 text-stone-600">All available stock is in your cart.</p>}
        </div>
      </div>
      <section className="mt-20">
        <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Related products</h2>
        <ProductGrid items={related} />
      </section>
    </div>
  );
}
