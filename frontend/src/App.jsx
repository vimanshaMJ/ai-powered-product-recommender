import { Link, Outlet } from 'react-router-dom';

export default function App() {
  return (
    <div className="container">
      <header className="topbar">
        <Link to="/" className="brand">AI Recommender</Link>
        <nav>
          <Link to="/">Products</Link>
          <Link to="/product/new" className="primary">Add Product</Link>
        </nav>
      </header>
      <Outlet />
      <footer className="footer">AI Powered Product Recommender</footer>
    </div>
  );
}