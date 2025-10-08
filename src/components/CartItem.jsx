import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { removeFromCart } = useCart();

  return (
    <div style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
      <h4>{item.name}</h4>
      <p>Quantity: {item.quantity}</p>
      <p>Price: ₹{item.price * item.quantity}</p>
      <button onClick={() => removeFromCart(item._id)}>Remove</button>
    </div>
  );
}

export default CartItem;
