import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

function Header() {
  const location = useLocation();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const isCartPage = location.pathname === '/cart';
  const isProductsPage = location.pathname === '/products';

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span className="logo-icon">🌿</span>
        <span className="logo-text">Paradise Nursery</span>
      </Link>

      <nav className="nav">
        {!isProductsPage && (
          <Link to="/products" className="nav-link">
            Plants
          </Link>
        )}
        {!isCartPage && (
          <Link to="/cart" className="nav-link cart-link">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{totalQuantity}</span>
          </Link>
        )}
        {isCartPage && (
          <Link to="/products" className="nav-link">
            Continue Shopping
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
