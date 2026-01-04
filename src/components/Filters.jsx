import { useEffect, useMemo, useState } from "react";

export default function Filters({ products = [], setSearch, setCategory, setSort }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const id = setTimeout(() => setSearch(query), 300);
    return () => clearTimeout(id);
  }, [query, setSearch]);

  const categories = useMemo(() => [...new Set(products.map(p => p.category))], [products]);

  return (
    <div className="filters">
      <input
        placeholder="Search product"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <select onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map(c => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select onChange={e => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button
        onClick={() => {
          setQuery("");
          setSearch("");
          setCategory("");
          setSort("");
        }}
      >
        Clear Filters
      </button>
    </div>
  );
}
