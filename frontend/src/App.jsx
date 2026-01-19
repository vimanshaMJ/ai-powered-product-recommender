import { Link, Outlet } from 'react-router-dom';

export default function App() {
  return (
    <div className="container">
      <header className="topbar">
        <Link to="/" className="brand">AI Product Recommender</Link>
        <nav>
          <Link to="/product/new" className="primary">Add Product</Link>
        </nav>
      </header>
      <Outlet />
      <footer className="footer">AI Powered Product Recommender - Made by Vimansha</footer>
    </div>
  );
}