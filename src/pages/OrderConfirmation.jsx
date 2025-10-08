import React from 'react';
import { Link } from 'react-router-dom';

const OrderConfirmation = () => {
  return (
    <div className="status-message">
      <h2>Thank You!</h2>
      <p>Your order has been placed successfully.</p>
      <Link to="/" className="button">Shop More</Link>
    </div>
  );
};

export default OrderConfirmation;