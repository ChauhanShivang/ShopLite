import { Link, NavLink } from "react-router-dom";

function Navbar({ links, tag }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          ShopLite
        </Link>
        {tag && <span className="tag">{tag}</span>}

        <nav className="nav-links">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;