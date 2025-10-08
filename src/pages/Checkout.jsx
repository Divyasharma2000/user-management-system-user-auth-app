import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../services/api'; // <-- Change this

const Checkout = () => {
  const { cartItems, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [error, setError] = useState(null);

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    setError(null);

    const orderData = {
      products: cartItems.map(item => ({
        productId: item._id,
        quantity: item.quantity,
      })),
      totalAmount: totalAmount,
    };

    try {
      await createOrder(orderData); // <-- Use the service
      clearCart();
      navigate('/order-confirmation');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsPlacingOrder(false);
    }
  };
  
  // ... baaki ka code same rahega
  return (
    <div className="checkout-page">
      <h2>Checkout Summary</h2>
      <div className="order-summary">
        {cartItems.map(item => (
          <div key={item._id} className="summary-item">
            <span>{item.name} (x{item.quantity})</span>
            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <hr />
        <div className="summary-total">
          <strong>Total</strong>
          <strong>₹{totalAmount.toFixed(2)}</strong>
        </div>
      </div>
      <button 
        onClick={handlePlaceOrder} 
        disabled={isPlacingOrder || cartItems.length === 0}
        className="button place-order-btn"
      >
        {isPlacingOrder ? 'Placing Order...' : 'Place Order'}
      </button>
      {error && <p className="error-message" style={{textAlign: 'center', marginTop: '1rem'}}>{error}</p>}
    </div>
  );
};

export default Checkout;