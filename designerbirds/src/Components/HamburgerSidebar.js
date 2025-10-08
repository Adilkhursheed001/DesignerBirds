import React, { useState } from "react";
import "../HamburgerMenu.css";
import { Link } from "react-router-dom";

const HamburgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="Hamburger-background">
      {/* Hamburger Icon */}
      <div className={`hamburger-icon ${isOpen ? "open" : ""}`} onClick={toggleMenu}>
        <div></div>
        <div></div>
        <div></div>
      </div>

      {/* Overlay Menu */}
      <div className={`overlay ${isOpen ? "overlay-open" : ""}`}>
        {/* <button className="close-btn" onClick={toggleMenu}>
          &times;
        </button> */}
        <ul className="menu-items">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <Link to ="/Work">
            <li>
            <a href="#">Work</a>
            </li>
            </Link>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
    </div>
  );
};

export default HamburgerMenu;
