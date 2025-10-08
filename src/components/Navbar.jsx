import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { itemCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">E-Commerce</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Products</Link></li>
        <li><Link to="/orders">My Orders</Link></li> {/* <-- Add this link */}
        <li><Link to="/cart">Cart ({itemCount})</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;