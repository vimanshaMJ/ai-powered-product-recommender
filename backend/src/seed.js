const db = require('./db');

const products = [
  { name: 'Eco Water Bottle', price: 12.99, category: 'Home', tags: 'eco,recycled,plastic-free', description: 'BPA-free, made from recycled materials.', image_url: '', rating: 4.3 },
  { name: 'Yoga Mat', price: 24.99, category: 'Sports', tags: 'fitness,home,mat', description: 'Non-slip 6mm cushioning.', image_url: '', rating: 4.1 },
  { name: 'Organic Cotton T-Shirt', price: 15.0, category: 'Fashion', tags: 'organic,eco,cotton', description: 'Soft organic cotton. Unisex.', image_url: '', rating: 4.4 },
  { name: 'Running Shoes', price: 59.0, category: 'Sports', tags: 'shoes,fitness,run', description: 'Breathable mesh, neutral support.', image_url: '', rating: 4.0 },
  { name: 'Stainless Lunch Box', price: 18.5, category: 'Home', tags: 'steel,reusable,eco', description: 'Leak-proof compartments.', image_url: '', rating: 4.2 },
  { name: 'Wireless Earbuds', price: 39.99, category: 'Electronics', tags: 'audio,bluetooth,accessories', description: 'Noise isolation, 20h battery.', image_url: '', rating: 4.1 }
];

const insert = db.prepare(`
INSERT INTO products (name, price, category, tags, description, image_url, rating)
VALUES (@name, @price, @category, @tags, @description, @image_url, @rating)
`);

db.exec('DELETE FROM products');

db.transaction(() => {
  for (const p of products) insert.run(p);
})();

console.log('Seeded products.');