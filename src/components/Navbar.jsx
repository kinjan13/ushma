import React, { useState } from "react";
import { Link } from "react-scroll";
import "./Navbar.css";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="USHMA Logo" />
      </div>

      <div className="menu-toggle" onClick={toggleMenu}>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
      </div>

      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li>
          <Link to="home" smooth={true} duration={800} offset={-80} onClick={closeMenu}>
            Home
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} duration={800} offset={-80} onClick={closeMenu}>
            About Us
          </Link>
        </li>
        <li>
          <Link to="services" smooth={true} duration={800} offset={-80} onClick={closeMenu}>
            Services
          </Link>
        </li>
        <li>
          <Link to="reviews" smooth={true} duration={800} offset={-80} onClick={closeMenu}>
            Reviews
          </Link>
        </li>
        <li>
          <Link to="contact" smooth={true} duration={800} offset={-80} onClick={closeMenu}>
            Contact Us
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
