const express = require('express');
const cors = require('cors');
const db = require('./db');
const { z } = require('zod');
const { scoreRecommendations, attachEco } = require('./recommender');

const app = express();
app.use(cors());
app.use(express.json());

const ProductSchema = z.object({
  name: z.string().min(1),
  price: z.number().nonnegative(),
  category: z.string().min(1),
  tags: z.string().optional().default(''),
  description: z.string().optional().default(''),
  image_url: z.string().optional().default(''),
  rating: z.number().optional().default(0)
});

// List with query filters
app.get('/api/products', (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;
  let sql = 'SELECT * FROM products';
  const where = [];
  const params = {};
  if (q) { where.push('(name LIKE @q OR description LIKE @q OR tags LIKE @q)'); params.q = `%${q}%`; }
  if (category) { where.push('category = @category'); params.category = category; }
  if (minPrice) { where.push('price >= @minPrice'); params.minPrice = Number(minPrice); }
  if (maxPrice) { where.push('price <= @maxPrice'); params.maxPrice = Number(maxPrice); }
  if (where.length) sql += ' WHERE ' + where.join(' AND ');
  sql += ' ORDER BY id DESC';
  const rows = db.prepare(sql).all(params).map(attachEco);
  res.json(rows);
});

// Read one
app.get('/api/products/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(attachEco(row));
});

// Create
app.post('/api/products', (req, res) => {
  const parsed = ProductSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  const st = db.prepare(`INSERT INTO products (name, price, category, tags, description, image_url, rating)
    VALUES (@name, @price, @category, @tags, @description, @image_url, @rating)`);
  const info = st.run(parsed.data);
  const created = db.prepare('SELECT * FROM products WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(attachEco(created));
});

// Update (partial)
app.put('/api/products/:id', (req, res) => {
  const parsed = ProductSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  const merged = { ...existing, ...parsed.data };
  db.prepare(`UPDATE products SET name=@name, price=@price, category=@category, tags=@tags,
    description=@description, image_url=@image_url, rating=@rating WHERE id=@id`)
    .run({ ...merged, id: existing.id });
  const updated = db.prepare('SELECT * FROM products WHERE id = ?').get(existing.id);
  res.json(attachEco(updated));
});

// Delete
app.delete('/api/products/:id', (req, res) => {
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  res.status(204).end();
});

// Recommendations
app.get('/api/products/:id/recommendations', (req, res) => {
  const base = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!base) return res.status(404).json({ error: 'Not found' });
  const others = db.prepare('SELECT * FROM products WHERE id != ?').all(base.id);
  const recs = scoreRecommendations(base, others).slice(0, 6).map(attachEco);
  res.json({ base: attachEco(base), recommendations: recs });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('API running on http://localhost:' + PORT));