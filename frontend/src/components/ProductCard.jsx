import { Link } from 'react-router-dom';

export default function ProductCard({ p }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h3>{p.name}</h3>
        {p.is_eco ? <span className="badge">Eco</span> : null}
      </div>
      <div style={{ color: 'rgba(128, 171, 214, 1)' }}>${p.price} • {p.category}</div>
      <div style={{ fontSize: 12, color: '#9fb0be', margin: '6px 0' }}>{p.tags}</div>
      <Link to={`/product/${p.id}`} className="button">View</Link>
    </div>
  );
}