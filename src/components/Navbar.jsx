import {
  BookOpen,
  Briefcase,
  Code2,
  Gauge,
  Home,
  Menu,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navigationLinks = [
  { label: "Home", to: "/", end: true, icon: Home },
  { label: "Counter", to: "/counter", icon: Gauge },
  { label: "React Topics", to: "/topics", icon: BookOpen },
  { label: "Mini CRM", to: "/crm", icon: Briefcase },
  { label: "Users", to: "/users", icon: Users },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">
            <Code2 size={20} aria-hidden="true" />
          </span>
          <span>ReactVerse</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <>
              <X size={18} aria-hidden="true" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Menu size={18} aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navigationLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? "nav-link nav-link-active" : "nav-link"
                }
                onClick={closeMenu}
              >
                <Icon size={17} aria-hidden="true" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
