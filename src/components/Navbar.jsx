import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileActive, setMobileActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileActive((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  };

  const closeMobileMenu = () => {
    setMobileActive(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar" aria-label="Main navigation">
        <div className="container">
          <a href="#" className="nav-logo" aria-label="Atelier home">
            <img
              src="/assets/images/brandnameonly.png"
              alt="Atelier"
              className="nav-brandname-img"
            />
          </a>
          <div className="nav-links" role="list">
            <a href="#about" role="listitem">About</a>
            <a href="#services" role="listitem">Services</a>
            <a href="#work" role="listitem">Works</a>
            <a href="#team" role="listitem">Team</a>
            <a href="#process" role="listitem">Process</a>
            <a href="#contact" className="nav-cta" role="listitem">Connect</a>
          </div>
          <button
            className={`hamburger ${mobileActive ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label={mobileActive ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileActive}
            aria-controls="mobileMenu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <nav
        className={`mobile-menu ${mobileActive ? 'active' : ''}`}
        id="mobileMenu"
        aria-label="Mobile navigation"
        aria-hidden={!mobileActive}
      >
        <a href="#about" onClick={closeMobileMenu}>About</a>
        <a href="#services" onClick={closeMobileMenu}>Services</a>
        <a href="#work" onClick={closeMobileMenu}>Works</a>
        <a href="#team" onClick={closeMobileMenu}>Team</a>
        <a href="#process" onClick={closeMobileMenu}>Process</a>
        <a href="#contact" onClick={closeMobileMenu}>Connect</a>
      </nav>
    </>
  );
};

export default React.memo(Navbar);
