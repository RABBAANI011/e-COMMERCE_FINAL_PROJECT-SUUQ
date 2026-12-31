import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Field from '../../components/Field';
import { CATEGORIES } from '../../data/products';
import { readPhoto } from '../../lib/photo';
import { validateProduct } from '../../lib/validate';
import { useStore } from '../../StoreContext';

const EMPTY = { name: '', category: '', price: '', stock: '', description: '', image: '', featured: false };

export default function ProductForm() {
  const { id } = useParams();
  const { getProduct } = useStore();
  const product = id && getProduct(id);
  if (id && !product) return <p className="py-16 text-center text-stone-600">This product no longer exists. <Link to="/admin/products" className="font-semibold text-accent">All products</Link></p>;
  return <Form key={id ?? 'new'} product={product} />;
}

function Form({ product }) {
  const { backend, run } = useStore();
  const navigate = useNavigate();
  // What the form started with, to save only what the admin changed. Otherwise a sale
  // made while this page is open would be undone by the old stock number.
  const [start] = useState(() => (product ? { ...EMPTY, ...product, price: String(product.price), stock: String(product.stock) } : EMPTY));
  const [form, setForm] = useState(start);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const errors = tried ? validateProduct(form) : {};
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const choosePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhotoError('');
    try {
      const image = await readPhoto(file);
      setForm((f) => ({ ...f, image }));
    } catch {
      setPhotoError('This file could not be read. Choose a JPG or PNG photo.');
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const first = Object.keys(validateProduct(form))[0];
    if (first) {
      setTried(true);
      e.currentTarget.elements[first].focus();
      return;
    }
    const clean = (f) => ({ name: f.name.trim(), category: f.category, price: Number(f.price), stock: Number(f.stock), description: f.description.trim(), image: f.image, featured: f.featured });
    const values = clean(form);
    setBusy(true);
    let work;
    if (product) {
      const before = clean(start);
      work = backend.updateProduct(product.id, Object.fromEntries(Object.entries(values).filter(([k, v]) => v !== before[k])));
    } else {
      const slug = values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'product';
      work = backend.addProducts([{ ...values, rating: 0, id: `${slug}-${Date.now().toString(36)}` }]);
    }
    if (await run(work, `${values.name} saved`)) navigate('/admin/products');
    else setBusy(false);
  };

  return (
    <form onSubmit={submit} noValidate className="card max-w-2xl space-y-5 p-5 sm:p-8">
      <h2 className="text-xl font-bold">{product ? 'Edit product' : 'Add product'}</h2>
      <Field id="name" label="Name" maxLength={100} value={form.name} onChange={change} error={errors.name} />
      <Field id="category" label="Category" as="select" value={form.category} onChange={change} error={errors.category}>
        <option value="">Choose a category</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="price" label="Price in USD" inputMode="decimal" value={form.price} onChange={change} error={errors.price} />
        <Field id="stock" label="In stock" inputMode="numeric" value={form.stock} onChange={change} error={errors.stock} />
      </div>
      <Field id="description" label="Description" as="textarea" rows={4} maxLength={1000} style={{ paddingBlock: 12 }} value={form.description} onChange={change} error={errors.description} />
      <div className="flex items-center gap-4">
        {form.image && <img src={form.image} alt="Current photo" className="size-24 rounded-2xl object-cover" />}
        <div className="min-w-0 flex-1"><Field id="image" label="Photo" type="file" accept="image/*" style={{ paddingBlock: 10 }} onChange={choosePhoto} error={photoError || errors.image} /></div>
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium">
        <input type="checkbox" name="featured" checked={form.featured} onChange={change} className="size-5 accent-accent" /> Show on the home page
      </label>
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className="btn btn-primary">{busy ? 'Saving…' : 'Save product'}</button>
        <Link to="/admin/products" className="btn btn-quiet">Cancel</Link>
      </div>
    </form>
  );
}
