import { useState, useMemo } from "react";
import { useProducts } from "../../hooks/useProducts";
import { useDebounce } from "../../hooks/useDebounce";
import ProductCard from "../../components/ProductCard";


function Home() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // wait until the user stops typing for 300ms before filtering
  const debouncedSearch = useDebounce(search, 300);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const visibleProducts = useMemo(() => {
  const term = debouncedSearch.trim().toLowerCase();

  return products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(term);
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });
}, [products, debouncedSearch, category]);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  function handleClear() {
    setSearch("");
    setCategory("All");
  }

  return (
    <div>
      <h1 className="page-title">All Products</h1>

      <div className="store-toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="chips">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "chip active" : "chip"}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="result-count">
        Showing {visibleProducts.length} of {products.length} products
      </p>

      {visibleProducts.length === 0 ? (
        <div className="empty">
          <p>
            {products.length === 0
              ? "No products available yet."
              : "No products match your search."}
          </p>
          {products.length > 0 && (
            <button className="btn-secondary" onClick={handleClear}>
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;