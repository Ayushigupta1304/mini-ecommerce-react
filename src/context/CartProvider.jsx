import { useReducer } from "react";
import { CartContext } from "./CartContext";

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.find(i => i.id === action.product.id);
      if (existing) {
        return state.map(i =>
          i.id === action.product.id
            ? { ...i, qty: Math.min(i.qty + 1, i.stock) }
            : i
        );
      }
      return [...state, { ...action.product, qty: 1 }];
    }

    case "REMOVE":
      return state.filter(i => i.id !== action.id);

    case "UPDATE":
      return state.map(i =>
        i.id === action.id
          ? { ...i, qty: Math.min(action.qty, i.stock) }
          : i
      );

    default:
      return state;
  }
}

export default function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
