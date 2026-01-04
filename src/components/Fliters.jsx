export default function Filters({ products, setSearch, setCategory, setSort }) {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="filters">
      <input
        placeholder="Search product"
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map(c => (
          <option key={c}>{c}</option>
        ))}
      </select>

      <select onChange={e => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button
        onClick={() => {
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
