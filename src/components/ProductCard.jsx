import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">
        {/* Yahan aap product image laga sakte hain agar model mein URL hai */}
      </div>
      <div className="product-card-content">
        <div>
          <h3>{product.name}</h3>
          <p className="price">₹{product.price.toFixed(2)}</p>
          <p className="stock">In Stock: {product.stock}</p>
        </div>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;