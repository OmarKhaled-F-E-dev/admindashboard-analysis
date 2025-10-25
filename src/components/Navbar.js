'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Admin Dashboard</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-links desktop-nav">
          <Link href="/" className={pathname === '/' ? 'active' : ''}>
            Admin Dashboard
          </Link>
          <Link href="/analysis" className={pathname === '/analysis' ? 'active' : ''}>
            Analysis Dashboard
          </Link>
        </div>

        {/* Mobile Menu Button - In Navbar */}
        <button
          className="mobile-menu-btn navbar-hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </nav>

      {/* Mobile Navigation - Outside navbar container */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-overlay" onClick={closeMenu}></div>

        {/* Mobile Menu Button - In Menu */}
        <button
          className="mobile-menu-btn menu-hamburger"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        <div className="mobile-nav-content">
          <Link
            href="/"
            className={pathname === '/' ? 'active' : ''}
            onClick={closeMenu}
          >
            Admin Dashboard
          </Link>
          <Link
            href="/analysis"
            className={pathname === '/analysis' ? 'active' : ''}
            onClick={closeMenu}
          >
            Analysis Dashboard
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;