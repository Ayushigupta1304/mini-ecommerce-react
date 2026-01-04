import { createContext, useReducer, useEffect, useContext } from "react";

const CartStateContext = createContext(null);
const CartDispatchContext = createContext(null);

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

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, [], () => {
    try {
      const raw = localStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  return (
    <CartStateContext.Provider value={cart}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}
export function useCart() {
  const context = useContext(CartStateContext);
  if (context === null) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}

export function useCartDispatch() {
  const context = useContext(CartDispatchContext);
  if (context === null) {
    throw new Error("useCartDispatch must be used within CartProvider");
  }
  return context;
}
