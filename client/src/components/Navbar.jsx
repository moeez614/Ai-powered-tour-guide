
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const navigation = [
  { label: "Explore", href: "#destinations" },
  { label: "Updates", href: "#updates" },
  { label: "Stories", href: "#stories" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="navbar">
        <a
          className="brand"
          href="/"
          aria-label="NOCK home"
          onClick={closeMenu}
        >
          nock<span>.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-login" href="/login">
            Sign in
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={22} strokeWidth={1.7} />
            ) : (
              <Menu size={22} strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      <div
        className={`mobile-navigation ${menuOpen ? "is-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {item.label}
              <ArrowUpRight size={16} strokeWidth={1.7} />
            </a>
          ))}

          <a
            className="mobile-sign-in"
            href="/login"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Sign in
            <ArrowUpRight size={16} strokeWidth={1.7} />
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
