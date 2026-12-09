import { useState, useEffect } from "react";
import { ProductsContext } from "./ProductsContext";
import * as productApi from "../api/productApi";

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // seed data on the first run
  useEffect(() => {
    productApi
      .getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function refresh() {
    setProducts(await productApi.getProducts());
  }

  async function addProduct(data) {
    await productApi.createProduct(data);
    await refresh();
  }

  async function updateProduct(id, data) {
    await productApi.updateProduct(id, data);
    await refresh();
  }

  async function deleteProduct(id) {
    await productApi.deleteProduct(id);
    await refresh();
  }

  async function resetProducts() {
    setProducts(await productApi.resetProducts());
  }

  const value = {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
  };

  return (
    <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
  );
}