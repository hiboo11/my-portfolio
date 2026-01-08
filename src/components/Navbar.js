// src/components/Navbar.js
import React from 'react';

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    window.scrollTo({
      top: element.offsetTop - 70, // offset for navbar height
      behavior: 'smooth'
    });
  }
};

function Navbar() {
  return (
    <nav className="navbar">
    <div className="nav-logo" onClick={() => scrollToSection('hero')}>
  <div className="logo-badge">
    <span className="logo-initials">HS</span> {/* ← Replace with your initials */}
  </div>
</div>
      <ul className="nav-links">
        <li onClick={() => scrollToSection('hero')}>Home</li>
        <li onClick={() => scrollToSection('about')}>About</li>
        <li onClick={() => scrollToSection('projects')}>Projects</li>
        <li onClick={() => scrollToSection('contact')}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;