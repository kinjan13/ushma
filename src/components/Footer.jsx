import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="footer" className="footer">
      <div className="footer-container">
        {/* --- Left Section --- */}
        <div className="footer-about">
          <img
            src="/images/logo.png"
            alt="Ushma Logo"
            className="footer-logo"
          />
          <p>
            Empowering businesses with tailored Zoho solutions.
            Let’s simplify your workflows and accelerate growth—together.
          </p>
        </div>

        {/* --- Quick Links --- */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>

        {/* --- Locations --- */}
        <div className="footer-location">
          <h3>Locations</h3>
          <p><strong>Headquarters:</strong> Gurugram, Delhi NCR</p>
          <p><strong>Branch:</strong> Kochi, Kerala</p>
          <h4>Business Hours</h4>
          <p>Mon – Fri: 10:00 AM – 7:00 PM</p>
        </div>

        {/* --- Contact / Social --- */}
        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <p>
            
              WhatsApp: +91 9958001511
            
          </p>
          <p>
            Email: team@ushma.biz
          </p>

          <div className="footer-social">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* --- Footer Bottom --- */}
      <div className="footer-bottom">
        <p>© 2025 Ushma. All rights reserved.</p>
        <p>Designed by <strong>Mayday Internet</strong></p>
      </div>
    </footer>
  );
};

export default Footer;
