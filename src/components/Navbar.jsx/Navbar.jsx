import React, { useState } from "react";
import "./Navbar.css"; // your CSS file

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">MyBrand</div>

      {/* Hamburger Icon */}
      <div
        className="hamburger"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${isOpen ? "show" : ""}`}>
        <li>
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
        </li>
        <li>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
        </li>
        <li>
          <a href="#project" onClick={() => setIsOpen(false)}>Projects</a>
        </li>
        <li>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
