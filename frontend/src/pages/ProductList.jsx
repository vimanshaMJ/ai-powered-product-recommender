import { useEffect, useState } from 'react';
import { listProducts, deleteProduct } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductList() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  async function load() {
    const res = await listProducts({ q, category });
    setItems(res);
  }

  useEffect(() => { load(); }, []); // initial
  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [q, category]);

  const categories = Array.from(new Set(items.map(p => p.category)));

  return (
    <>
      <div className="row" style={{ margin: '12px 0' }}>
        <input className="input" placeholder="Search name/tags/description..." value={q} onChange={e => setQ(e.target.value)} />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button className="button" onClick={load}>Filter</button>
      </div>
      <div className="grid">
        {items.map(p => (
          <div key={p.id}>
            <ProductCard p={p} />
            <div className="row" style={{ marginTop: 6 }}>
              <a className="button" href={`/product/${p.id}/edit`}>Edit</a>
              <button className="button danger" onClick={async () => { await deleteProduct(p.id); load(); }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}