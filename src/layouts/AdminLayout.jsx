import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const adminLinks = [
  { to: "/admin/products", label: "Products" },
  { to: "/admin/products/new", label: "Add Product" },
  { to: "/", label: "View Store" },
];

function AdminLayout() {
  return (
    <>
      <Navbar links={adminLinks} tag="Admin" />
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default AdminLayout;