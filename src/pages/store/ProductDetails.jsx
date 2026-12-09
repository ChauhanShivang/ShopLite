import { Link, useParams } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";

function ProductDetails() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading product...</p>;
  if (error) return <p className="error">{error}</p>;

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="card form-card">
        <p className="empty">Product not found.</p>
        <Link to="/" className="back-link">
          ← Back to products
        </Link>
      </div>
    );
  }

  let stockBadge;
  if (product.stock === 0) {
    stockBadge = <span className="badge badge-out">Out of stock</span>;
  } else if (product.stock <= 5) {
    stockBadge = (
      <span className="badge badge-low">Only {product.stock} left</span>
    );
  } else {
    stockBadge = (
      <span className="badge badge-ok">In stock ({product.stock} available)</span>
    );
  }

  return (
    <div>
      <Link to="/" className="back-link">
        ← Back to products
      </Link>

      <div className="card details">
        <img className="details-image" src={product.image} alt={product.name} />

        <div className="details-info">
          <p className="card-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="details-price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
          {stockBadge}
          <p className="details-description">{product.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;