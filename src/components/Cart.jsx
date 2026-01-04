import { useMemo } from "react";
import { useCart, useCartDispatch } from "../context/CartContext";

export default function Cart() {
  const cart = useCart();
  const dispatch = useCartDispatch();

  if (!cart || cart.length === 0) return <p>Cart is empty</p>;

  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((sum, item) => sum + item.qty * item.price, 0), [cart]);

  return (
    <div className="cart">
      <h3>Cart ({totalItems})</h3>
      <p>Total: ₹{totalPrice}</p>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <span>{item.title}</span>

          <input
            type="number"
            min="1"
            max={item.stock}
            value={item.qty}
            onChange={e =>
              dispatch({
                type: "UPDATE",
                id: item.id,
                qty: Number(e.target.value)
              })
            }
          />

          <button type="button" onClick={() => dispatch({ type: "REMOVE", id: item.id })}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
