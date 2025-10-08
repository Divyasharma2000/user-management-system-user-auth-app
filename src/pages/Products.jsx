import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api'; // <-- Change this

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProducts = async () => { // Renamed for clarity
      try {
        const data = await fetchProducts(); // <-- Use the service
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  // ... baaki ka code same rahega
  if (loading) return <div className="status-message">Loading products...</div>;
  if (error) return <div className="status-message error-message">Error: {error}</div>;

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;