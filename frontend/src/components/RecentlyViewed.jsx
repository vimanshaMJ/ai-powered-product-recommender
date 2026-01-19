import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export function pushRecentlyViewed(p) {
  const key = 'recent';
  const arr = JSON.parse(localStorage.getItem(key) || '[]').filter(x => x.id !== p.id);
  arr.unshift({ id: p.id, name: p.name, price: p.price, category: p.category, is_eco: p.is_eco });
  localStorage.setItem(key, JSON.stringify(arr.slice(0, 8)));
}

export default function RecentlyViewed({ currentId }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const arr = JSON.parse(localStorage.getItem('recent') || '[]').filter(x => x.id !== currentId);
    setItems(arr);
  }, [currentId]);
  if (!items.length) return null;
  return (
    <>
      <h3>Recently viewed</h3>
      <div className="row">
        {items.map(i => (
          <Link key={i.id} to={`/product/${i.id}`} className="pill">{i.name}</Link>
        ))}
      </div>
    </>
  );
}