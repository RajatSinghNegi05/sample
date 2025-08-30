import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo / Name */}
        <div className="footer-logo">
          <h2>Rajat Singh Negi</h2>
        </div>

        {/* Navigation */}
        <ul className="footer-nav">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Social Media */}
        <div className="footer-social">
          <a href="https://github.com/RajatSinghNegi05" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/rajat-developer/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://twitter.com/your-username" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Rajat Singh Negi | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
