import React, { useState, useEffect } from 'react';
import { fetchOrders } from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getOrders = async () => {
      try {
        const data = await fetchOrders();
        setOrders(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getOrders();
  }, []);

  if (loading) return <div className="status-message">Loading your orders...</div>;
  if (error) return <div className="status-message error-message">Error: {error}</div>;

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <strong>Order ID:</strong> {order._id}
                <span><strong>Status:</strong> {order.status}</span>
              </div>
              <div className="order-card-body">
                <p><strong>Total Amount:</strong> ₹{order.totalAmount.toFixed(2)}</p>
                <p><strong>Products:</strong></p>
                <ul>
                  {order.products.map(item => (
                     // Some products might be deleted, so we check if productId is not null
                    <li key={item.productId?._id || item._id}> 
                      {item.productId ? `${item.productId.name} (Qty: ${item.quantity})` : 'Product not available'}
                    </li>
                  ))}
                </ul>
              </div>
               <div className="order-card-footer">
                Ordered on: {new Date(order.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;