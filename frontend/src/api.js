const API = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export async function listProducts(params = {}) {
  const q = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/api/products${q ? `?${q}` : ''}`);
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API}/api/products/${id}`);
  return res.json();
}

export async function createProduct(data) {
  const res = await fetch(`${API}/api/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, price: Number(data.price) })
  });
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${API}/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, price: Number(data.price) })
  });
  return res.json();
}

export async function deleteProduct(id) {
  await fetch(`${API}/api/products/${id}`, { method: 'DELETE' });
}

export async function getRecommendations(id) {
  const res = await fetch(`${API}/api/products/${id}/recommendations`);
  return res.json();
}