import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const storeLinks = [
  { to: "/", label: "Home" },
  { to: "/admin/products", label: "Admin" },
];

function StoreLayout() {
  return (
    <>
      <Navbar links={storeLinks} />
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default StoreLayout;