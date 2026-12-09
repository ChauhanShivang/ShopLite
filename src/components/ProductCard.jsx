import { memo } from "react";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const outOfStock = product.stock === 0;

  return (
    <Link
      to={`/product/${product.id}`}
      className={outOfStock ? "product-card out-of-stock" : "product-card"}
    >
      <div className="card-image">
        <img src={product.image} alt={product.name} />
        {outOfStock && (
          <span className="badge badge-out card-badge">Out of stock</span>
        )}
      </div>
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">₹{product.price.toLocaleString("en-IN")}</p>
      </div>
    </Link>
  );
}

export default memo(ProductCard);