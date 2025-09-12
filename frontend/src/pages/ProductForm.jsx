import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { createProduct, getProduct, updateProduct } from '../api.js';

export default function ProductForm({ edit }) {
    const params = useParams();
    const location = useLocation();
    const isEdit = edit || location.pathname.endsWith('/edit');
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '', price: '', category: '', tags: '', description: '', image_url: '', rating: 0
    });

    useEffect(() => {
        if (isEdit && params.id) {
            getProduct(params.id).then(p => setForm({
                name: p.name, price: p.price, category: p.category, tags: p.tags,
                description: p.description, image_url: p.image_url, rating: p.rating
            }));
        }
    }, [isEdit, params.id]);

    async function onSubmit(e) {
        e.preventDefault();
        if (isEdit) {
            await updateProduct(params.id, form);
            navigate(`/product/${params.id}`);
        } else {
            const created = await createProduct(form);
            navigate(`/product/${created.id}`);
        }
    }

    function set(k, v) { setForm(prev => ({ ...prev, [k]: v })); }

    return (
        <form onSubmit={onSubmit} className="card" style={{ maxWidth: 640 }}>
            <h2>{isEdit ? 'Edit' : 'Create'} product</h2>
            <div className="label">Name</div>
            <input className="input" value={form.name} onChange={e => set('name', e.target.value)} required />
            <div className="label">Price</div>
            <input className="input" type="number" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} required />
            <div className="label">Category</div>
            <input className="input" value={form.category} onChange={e => set('category', e.target.value)} required />
            <div className="label">Tags (comma-separated)</div>
            <input className="input" value={form.tags} onChange={e => set('tags', e.target.value)} />
            <div className="label">Description</div>
            <textarea rows="4" value={form.description} onChange={e => set('description', e.target.value)} />
            <div className="label">Image URL (optional)</div>
            <input className="input" value={form.image_url} onChange={e => set('image_url', e.target.value)} />
            <div className="label">Rating (0-5)</div>
            <input className="input" type="number" step="0.1" value={form.rating} onChange={e => set('rating', e.target.value)} />
            <div className="row" style={{ marginTop: 12 }}>
                <button className="button primary" type="submit">{isEdit ? 'Save changes' : 'Create product'}</button>
                <button className="button" type="button" onClick={() => history.back()}>Cancel</button>
            </div>
        </form>
    );
}