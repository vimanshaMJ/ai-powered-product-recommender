import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct, getRecommendations } from '../api.js';
import RecentlyViewed, { pushRecentlyViewed } from '../components/RecentlyViewed.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [recs, setRecs] = useState([]);
  const [wishlist, setWishlist] = useState(() => new Set(JSON.parse(localStorage.getItem('wishlist') || '[]')));

  useEffect(() => {
    async function load() {
      const p = await getProduct(id);
      setProduct(p);
      pushRecentlyViewed(p);
      const r = await getRecommendations(id);
      setRecs(r.recommendations);
    }
    load();
  }, [id]);

  function toggleWishlist(pid) {
    const s = new Set(wishlist);
    s.has(pid) ? s.delete(pid) : s.add(pid);
    setWishlist(s);
    localStorage.setItem('wishlist', JSON.stringify([...s]));
  }

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <h2>
        {product.name} {product.is_eco ? <span className="badge">Eco</span> : null}
      </h2>
      <div style={{ color: 'rgba(140, 136, 211, 1)' }}>${product.price} • {product.category}</div>
      <p>{product.description}</p>
      <div className="row">
        <button className="button primary" onClick={() => toggleWishlist(product.id)}>
          {wishlist.has(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </button>
        <Link className="button" to={`/product/${product.id}/edit`}>Edit</Link>
        <Link className="button" to="/">Back</Link>
      </div>

      <h3 style={{ marginTop: 16 }}>Recommended</h3>
      <div className="grid">
        {recs.map(r => (
          <div key={r.id} className="card">
            <strong>{r.name}</strong> {r.is_eco ? <span className="badge">Eco</span> : null}
            <div style={{ color: 'rgba(140, 136, 211, 1)' }}>${r.price} • {r.category}</div>
            <div style={{ fontSize: 12, color: '#9fb0be', margin: '6px 0' }}>{r.tags}</div>
            <Link to={`/product/${r.id}`} className="button">View</Link>
          </div>
        ))}
      </div>

      <RecentlyViewed currentId={product.id} />
    </div>
  );
}