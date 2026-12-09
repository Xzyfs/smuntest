import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Name of the nav item whose dropdown is currently open (desktop hover / mobile accordion)
  const [openDropdown, setOpenDropdown] = useState(null);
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

  // Prevent body scroll when mobile menu is open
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

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Secretariat', path: '/secretariat' },
    { name: 'Committees', path: '/committees' },
    { name: 'Resources', path: '/resources' },
    { name: 'Conference Details', path: '/conference-details' },
    { name: 'Registration', path: '/registration' },
    { name: 'Sponsors', path: '/sponsors' },
    { name: 'Contact Us', path: '/contact' },
  ];

  // Dropdown menus keyed by nav item name.
  // `route` items use react-router Link; `external` items open a new tab.
  const dropdowns = {
    Secretariat: [
      { name: 'Secretary General', path: '/letter/sg', type: 'route' },
      { name: 'Deputy Secretary General', path: '/letter/dsg', type: 'route' },
      { name: 'Directors General of Committees', path: '/letter/dg-committees', type: 'route' },
      { name: 'Directors General of Conference', path: '/letter/dg-conference', type: 'route' },
      { name: 'Directors General of Outreach', path: '/letter/dg-outreach', type: 'route' },
      { name: "Charge d'Affaires", path: '/letter/charge-affaires', type: 'route' },
      { name: 'Editor-in-Chief', path: '/letter/eic', type: 'route' },
    ],
    'Conference Details': [
      { name: 'Conference Policy', path: '/conf_policy.pdf', type: 'external' },
      { name: 'Accommodation', path: '/Accomodation Details 2026.pdf', type: 'external' },
    ],
  };

  // Treat the parent link as active when any of its dropdown routes are open (letters only).
  const isSectionActive = (name) => {
    if (name === 'Secretariat') return location.pathname.startsWith('/letter/');
    return false;
  };

  const toggleDropdown = (name) => {
    setOpenDropdown((current) => (current === name ? null : name));
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''} ${isMobileMenuOpen ? 'navbar--menu-open' : ''}`}>
      <div className="navbar__container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <img src="/SMUN LOGO - NO BG.png" alt="SMUN" className="navbar__logo-img" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar__nav hide-mobile">
          <ul className="navbar__list">
            {navLinks.map((link) => {
              const dropdown = dropdowns[link.name];
              return (
                <li
                  key={link.name}
                  className={`navbar__item ${dropdown ? 'navbar__item--has-dropdown' : ''}`}
                  onMouseEnter={() => dropdown && setOpenDropdown(link.name)}
                  onMouseLeave={() => dropdown && setOpenDropdown(null)}
                >
                  <Link
                    to={link.path}
                    className={`navbar__link ${location.pathname === link.path || isSectionActive(link.name) ? 'navbar__link--active' : ''}`}
                  >
                    {link.name}
                    {dropdown && (
                      <span className={`navbar__dropdown-arrow ${openDropdown === link.name ? 'navbar__dropdown-arrow--open' : ''}`}>
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                    )}
                  </Link>
                  {dropdown && (
                    <div className={`navbar__dropdown ${openDropdown === link.name ? 'navbar__dropdown--open' : ''}`}>
                      <div className="navbar__dropdown-inner">
                        {dropdown.map((item) =>
                          item.type === 'external' ? (
                            <a
                              key={item.path}
                              href={item.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="navbar__dropdown-link"
                            >
                              {item.name}
                            </a>
                          ) : (
                            <Link
                              key={item.path}
                              to={item.path}
                              className={`navbar__dropdown-link ${location.pathname === item.path ? 'navbar__dropdown-link--active' : ''}`}
                            >
                              {item.name}
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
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

      {/* Mobile Navigation */}
      <nav className={`navbar__mobile-nav ${isMobileMenuOpen ? 'navbar__mobile-nav--open' : ''}`}>
        <ul className="navbar__mobile-list">
          {navLinks.map((link) => {
            const dropdown = dropdowns[link.name];
            if (!dropdown) {
              return (
                <li key={link.name} className="navbar__mobile-item">
                  <Link to={link.path} className="navbar__mobile-link">
                    {link.name}
                  </Link>
                </li>
              );
            }
            return (
              <li key={link.name} className="navbar__mobile-item">
                <div className="navbar__mobile-accordion">
                  <Link to={link.path} className="navbar__mobile-link">
                    {link.name}
                  </Link>
                  <button
                    className={`navbar__mobile-accordion-toggle ${openDropdown === link.name ? 'navbar__mobile-accordion-toggle--open' : ''}`}
                    onClick={() => toggleDropdown(link.name)}
                    aria-label={`Toggle ${link.name} menu`}
                    aria-expanded={openDropdown === link.name}
                  >
                    <svg width="12" height="8" viewBox="0 0 10 6" fill="none">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
                <div className={`navbar__mobile-submenu ${openDropdown === link.name ? 'navbar__mobile-submenu--open' : ''}`}>
                  {dropdown.map((item) =>
                    item.type === 'external' ? (
                      <a
                        key={item.path}
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="navbar__mobile-submenu-link"
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="navbar__mobile-submenu-link"
                      >
                        {item.name}
                      </Link>
                    )
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
