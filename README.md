# AI-powered Product Recommender (Rule-based)

## Choice of technology
- Node.js + Express + SQLite for backend.
- React + Vite for a fast, minimal UI.
- zod for payload validation, react-router-dom for routing.

## Design decisions
- Products table with tags as CSV for simplicity (can normalize later).
- Rule-based recommender:
  - Score = 0.5 * sameCategory + 0.3 * jaccard(tags) + 0.2 * priceProximity
  - Explainable, deterministic, easy to tune.
- Eco-friendly badge derived from tags/description text cues.
- Wishlist + Recently viewed in localStorage to avoid auth/backend complexity.

## Implementation details
- Backend:
  - CRUD: GET/POST /api/products, GET/PUT/DELETE /api/products/:id
  - Recommendations: GET /api/products/:id/recommendations
  - Files: db.js (schema), seed.js (sample data), recommender.js (scoring), server.js (API)
- Frontend:
  - Pages: ProductList, ProductDetail (with recommendations), ProductForm (create/edit)
  - Components: ProductCard, RecentlyViewed
  - API wrapper in src/api.js

## Setup
- Backend:
  - npm install
  - npm run seed
  - npm run dev (http://localhost:3000)
- Frontend:
  - npm install
  - set VITE_API_BASE=http://localhost:3000
  - npm run dev (http://localhost:5173)

## Concerns & challenges
- Tag hygiene affects Jaccard; normalized tag tables would help at scale.
- Cold-start for unique items; price proximity provides a fallback.
- No pagination/auth for brevity.

## Improvements with more time
- Pagination and sorting; server-side wishlist with users.
- Tag normalization, TF-IDF/embeddings for semantic similarity.
- AB tests for weights; caching precomputed similarities.
- Image handling (uploads, CDN), ratings/reviews, category taxonomy.

## References
- Express docs, better-sqlite3 docs, React docs