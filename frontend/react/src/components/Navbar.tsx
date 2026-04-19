import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/explore", label: "Explore" },
    { to: "/create-request", label: "Create Request" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/ai-center", label: "AI Center" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <header className="navbar navbar-glass">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Helplytics AI
        </Link>

        <button className="menu-btn" onClick={() => setOpen((prev) => !prev)}>
          {open ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}