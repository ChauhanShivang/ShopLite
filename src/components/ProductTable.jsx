function ProductTable({ products, onEdit, onDelete }) {
  return (
    <table className="product-table">
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>
              <img className="thumb" src={product.image} alt={product.name} />
            </td>
            <td>{product.name}</td>
            <td>{product.category}</td>
            <td>₹{product.price.toLocaleString("en-IN")}</td>
            <td>
              {product.stock === 0 ? (
                <span className="badge badge-out">Out of stock</span>
              ) : (
                product.stock
              )}
            </td>
            <td className="actions">
              <button onClick={() => onEdit(product.id)}>Edit</button>
              <button className="btn-danger" onClick={() => onDelete(product)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;