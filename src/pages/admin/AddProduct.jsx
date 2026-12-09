import { Link, useNavigate } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import ProductForm from "../../components/ProductForm";

function AddProduct() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  async function handleAdd(data) {
    await addProduct(data);
    navigate("/admin/products");
  }

  return (
    <div className="card form-card">
      <Link to="/admin/products" className="back-link">
        ← Back to products
      </Link>
      <h1>Add Product</h1>
      <ProductForm onSubmit={handleAdd} submitLabel="Add Product" />
    </div>
  );
}

export default AddProduct;