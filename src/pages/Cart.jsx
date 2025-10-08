import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, totalAmount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="status-message">
        <h2>Your Cart is Empty</h2>
        <Link to="/" className="button">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      <ul className="cart-items-list">
        {cartItems.map((item) => (
          <li key={item._id} className="cart-item">
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ₹{item.price.toFixed(2)}</p>
            </div>
            <button onClick={() => removeFromCart(item._id)} className="remove-btn">
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="cart-summary">
        <h3>Total: ₹{totalAmount.toFixed(2)}</h3>
        <Link to="/checkout" className="button checkout-btn">Proceed to Checkout</Link>
      </div>
    </div>
  );
};

export default Cart;