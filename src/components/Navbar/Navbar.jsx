import React, { useState } from "react";
import "./Navbar.css";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="custom-navbar">
      <div className="container-fluid nav-wrapper">

        {/* Logo */}
        <div className="logo-section">
          <div className="logo-icon">
            💼
          </div>

          <div className="logo-text">
            <h4>JobPortal</h4>
            <span>Find Your Dream Job</span>
          </div>
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <a href="/">Home</a>
          </li>

          <li>
            <a href="/jobs">Find Job</a>
          </li>

          <li>
            <a href="/contact">Contact Us</a>
          </li>

          <div className="mobile-buttons">
            <button className="login-btn">Login</button>
            <button className="register-btn">Register</button>
          </div>
        </ul>

        {/* Buttons */}
<div className="desktop-buttons">
  <Link
    to="/login"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button className="login-btn">
      Register / Login
    </button>
  </Link>
</div>
        {/* Mobile Menu */}
        <div
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;