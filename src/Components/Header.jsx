import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu helper
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="navbar-head ">
      <div className="logo">
        <Link to="/" className="logo-link" onClick={closeMenu}>
          <h1>
            P.S Mickleson<span>Trucking Company</span>
          </h1>
        </Link>
      </div>

      {/* Changed <a> tags to <NavLink> for proper React routing */}
      <nav className={`nav-links ${isMenuOpen ? "active" : ""}`}>
        <NavLink to="/about" onClick={closeMenu}>
          About Us
        </NavLink>
        <NavLink to="/services" onClick={closeMenu}>
          Services
        </NavLink>
        <NavLink to="/contact" onClick={closeMenu}>
          Contact Us
        </NavLink>
      </nav>

      <div className="nav-right">
        <div className="contact-info">
          <span className="phone-icon">📞</span>
          <span className="phone-number">803-238-2738</span>
        </div>

        {/* Wrapped button in Link to navigate to the quote page */}
        <Link to="/book-quote">
          <button className="contact-btn large-btn" onClick={closeMenu}>
            Get Quote
          </button>
        </Link>

        <div className="hamburger" onClick={toggleMenu}>
          <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
          <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
          <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
        </div>
      </div>
    </header>
  );
}
