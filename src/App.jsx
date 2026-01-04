import { useEffect, useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import { CartProvider } from "./context/CartContext";
import "./index.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (search) {
      data = data.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      data = data.filter(p => p.category === category);
    }

    if (sort === "low") data.sort((a, b) => a.price - b.price);
    if (sort === "high") data.sort((a, b) => b.price - a.price);

    return data;
  }, [products, search, category, sort]);

  return (
    <CartProvider>
      <h1>Mini E-Commerce</h1>

      <Filters
        products={products}
        setSearch={setSearch}
        setCategory={setCategory}
        setSort={setSort}
      />

      <div className="layout">
        <ProductList products={filteredProducts} />
        <Cart />
      </div>
    </CartProvider>
  );
}
