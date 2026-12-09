import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import ProductTable from "../../components/ProductTable";
import ConfirmModal from "../../components/ConfirmModal";

const PAGE_SIZE = 5;

function ProductList() {
  const { products, loading, error, deleteProduct, resetProducts } =
    useProducts();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [productToDelete, setProductToDelete] = useState(null);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }, [products, search]);

   const handleCancelDelete = useCallback(() => {
    setProductToDelete(null);
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setPage(1);
  }

  async function handleConfirmDelete() {
    await deleteProduct(productToDelete.id);
    setProductToDelete(null);
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Products</h1>
        <div>
          <button className="btn-secondary" onClick={resetProducts}>Reset to seed data</button>
          <button onClick={() => navigate("/admin/products/new")}>
            + Add Product
          </button>
        </div>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="Search by name or category..."
        value={search}
        onChange={handleSearchChange}
      />

      {filtered.length === 0 ? (
        <p className="empty">No products found.</p>
      ) : (
        <>
          <ProductTable
            products={pageItems}
            onEdit={(id) => navigate(`/admin/products/${id}/edit`)}
            onDelete={setProductToDelete}
          />

          <div className="pagination">
            <button
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages} ({filtered.length} products)
            </span>
            <button
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}

       <ConfirmModal
        isOpen={productToDelete !== null}
        title="Delete product?"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

    </div>
  );
}

export default ProductList;