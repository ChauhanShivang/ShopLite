import { Link, useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import ProductForm from "../../components/ProductForm";

function EditProduct() {
  const { id } = useParams();
  const { products, loading, updateProduct } = useProducts();
  const navigate = useNavigate();

  if (loading) return <p>Loading product...</p>;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="card form-card">
        <p className="empty">Product not found.</p>
        <Link to="/admin/products" className="back-link">
          ← Back to products
        </Link>
      </div>
    );
  }

  async function handleUpdate(data) {
    await updateProduct(id, data);
    navigate("/admin/products");
  }

  return (
    <div className="card form-card">
      <Link to="/admin/products" className="back-link">
        ← Back to products
      </Link>
      <h1>Edit Product</h1>
      <ProductForm
        key={product.id}
        defaultValues={product}
        onSubmit={handleUpdate}
        submitLabel="Update Product"
      />
    </div>
  );
}

export default EditProduct;