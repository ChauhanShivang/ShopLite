import { seedProducts } from "../data/seedProducts";

const STORAGE_KEY = "shoplite_products";

function readProducts() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  // first run: nothing saved yet, so save the seed data
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts));
  return seedProducts;
}

function writeProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

// Read
export async function getProducts() {
  return readProducts();
}

// Create
export async function createProduct(data) {
  const product = {
    ...data,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  writeProducts([product, ...readProducts()]);
  return product;
}

// Update
export async function updateProduct(id, data) {
  const products = readProducts();
  const existing = products.find((p) => p.id === id);
  if (!existing) {
    throw new Error("Product not found");
  }
  const updated = { ...existing, ...data, id };
  writeProducts(products.map((p) => (p.id === id ? updated : p)));
  return updated;
}

// Delete
export async function deleteProduct(id) {
  writeProducts(readProducts().filter((p) => p.id !== id));
}

export async function resetProducts() {
  writeProducts(seedProducts);
  return seedProducts;
}