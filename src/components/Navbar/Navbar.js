import { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">
          <Link to="/">Sibz Glamour</Link> {/* Logo links to Home */}
        </h2>
        <ul
          className={isMobileMenuOpen ? "nav-links-mobile" : "nav-links"}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <li><Link to="/">Home</Link></li> {/* Changed to React Router Link */}
          <li><Link to="/gallery">Gallery</Link></li> {/* Optional: create route */}
          <li><Link to="/about">About</Link></li> {/* Optional: create route */}
          <li><Link to="/contact">Contact</Link></li> {/* Optional: create route */}
          <li><Link to="/book" className="book-now-btn">Book Now</Link></li> {/* Optional: create route */}
        </ul>
        <div
          className="mobile-menu-icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✖" : "☰"}
        </div>
      </div>
    </nav>
  );
}
