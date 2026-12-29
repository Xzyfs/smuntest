import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { letters, letterOrder } from '../data/letters';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const closeTimerRef = useRef(null);
  const desktopNavRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  useEffect(() => {
    if (!openDropdown) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenDropdown(null);
    };
    const handlePointerDown = (event) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [openDropdown]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const openDropdownFor = (name) => {
    window.clearTimeout(closeTimerRef.current);
    setOpenDropdown(name);
  };

  const scheduleCloseDropdown = () => {
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenDropdown(null), 180);
  };

  const secretariatLetters = letterOrder.map((slug) => ({
    name: letters[slug].navLabel,
    path: `/letter/${slug}`,
  }));

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Secretariat', path: '/secretariat', children: secretariatLetters },
    { name: 'Committees', path: '/committees' },
    { name: 'Essay Competition', path: '/essay-competition' },
    { name: 'Resources', path: '/resources' },
    { name: 'Conference Details', path: '/conference-details' },
    { name: 'Registration', path: '/registration' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const chevron = (
    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} ${isMobileMenuOpen ? 'navbar--menu-open' : ''}`}>
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          <img src="/SMUN LOGO - NO BG.png" alt="SMUN" className="navbar__logo-img" />
        </Link>

        <nav className="navbar__nav hide-mobile" ref={desktopNavRef}>
          <ul className="navbar__list">
            {navLinks.map((link) => {
              const isDropdownOpen = openDropdown === link.name;
              return (
                <li
                  key={link.name}
                  className={`navbar__item${link.children ? ' navbar__item--has-dropdown' : ''}${isDropdownOpen ? ' navbar__item--open' : ''}`}
                  onMouseEnter={link.children ? () => openDropdownFor(link.name) : undefined}
                  onMouseLeave={link.children ? scheduleCloseDropdown : undefined}
                  onFocus={link.children ? () => openDropdownFor(link.name) : undefined}
                  onBlur={link.children ? (event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenDropdown(null);
                    }
                  } : undefined}
                >
                  <Link
                    to={link.path}
                    className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                  >
                    {link.name}
                    {link.children && <span className="navbar__dropdown-arrow">{chevron}</span>}
                  </Link>
                  {link.children && (
                    <div className={`navbar__dropdown${isDropdownOpen ? ' navbar__dropdown--open' : ''}`}>
                      <div className="navbar__dropdown-inner">
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className={`navbar__dropdown-link ${location.pathname === child.path ? 'navbar__dropdown-link--active' : ''}`}
                            onClick={() => setOpenDropdown(null)}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          className="navbar__mobile-toggle hide-desktop"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span className={`navbar__hamburger ${isMobileMenuOpen ? 'navbar__hamburger--open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      <nav className={`navbar__mobile-nav ${isMobileMenuOpen ? 'navbar__mobile-nav--open' : ''}`}>
        <ul className="navbar__mobile-list">
          {navLinks.map((link) => (
            <li key={link.name} className="navbar__mobile-item">
              {link.children ? (
                <>
                  <div className="navbar__mobile-accordion">
                    <Link to={link.path} className="navbar__mobile-link">
                      {link.name}
                    </Link>
                    <button
                      type="button"
                      className={`navbar__mobile-accordion-toggle ${openAccordion === link.name ? 'navbar__mobile-accordion-toggle--open' : ''}`}
                      aria-expanded={openAccordion === link.name}
                      aria-label={`Toggle ${link.name} letters`}
                      onClick={() => setOpenAccordion(openAccordion === link.name ? null : link.name)}
                    >
                      {chevron}
                    </button>
                  </div>
                  <div className={`navbar__mobile-submenu ${openAccordion === link.name ? 'navbar__mobile-submenu--open' : ''}`}>
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="navbar__mobile-submenu-link"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link to={link.path} className="navbar__mobile-link">
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
