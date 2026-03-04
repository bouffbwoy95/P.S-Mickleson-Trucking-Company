import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-content">
        {/* Large Central Brand Logo */}
        <div className="footer-brand">
          <h2 className="footer-logo-text">P.S MICKLESON</h2>
          <span className="footer-tagline">LOGISTICS</span>
        </div>

        {/* Horizontal Navigation Menu */}
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/book-quote">Get A Quote</Link>
        </nav>

        {/* Contact Pill Button */}
        <div className="footer-contact-pill">
          <a href="mailto:PsMickleson@gmail.com">
            Email Us: PsMickleson@gmail.com
          </a>
        </div>

        {/* Social Icons (Circles) */}
        <div className="footer-socials">
          <a href="#" className="social-circle">
            f
          </a>
          <a href="#" className="social-circle">
            in
          </a>
          <a href="#" className="social-circle">
            G
          </a>
        </div>

        {/* Copyright & Legal */}
        <div className="footer-bottom">
          <p>© {currentYear} P.S Mickleson. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
