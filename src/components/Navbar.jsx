import { useState, useEffect, useCallback, useRef } from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Platform', href: '#platform' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'AI Sandbox', href: '#ai-sandbox' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuState, setMenuState] = useState('hidden'); // 'hidden' | 'open' | 'closing'
  const [activeHash, setActiveHash] = useState('#home');
  const closingTimer = useRef(null);

  // ── Hash tracking for active navigation highlight ──
  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash || '#home');
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // ── Scroll listener for shrink effect ──
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Lock body scroll when mobile menu is open ──
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // ── Open mobile menu ──
  const openMenu = useCallback(() => {
    if (closingTimer.current) {
      clearTimeout(closingTimer.current);
      closingTimer.current = null;
    }
    setMobileOpen(true);
    setMenuState('open');
  }, []);

  // ── Close mobile menu with animation ──
  const closeMenu = useCallback(() => {
    setMenuState('closing');
    closingTimer.current = setTimeout(() => {
      setMobileOpen(false);
      setMenuState('hidden');
      closingTimer.current = null;
    }, 300); // match CSS animation duration
  }, []);

  // ── Toggle ──
  const toggleMenu = useCallback(() => {
    if (mobileOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [mobileOpen, openMenu, closeMenu]);

  // ── Close on Escape key ──
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && mobileOpen) closeMenu();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen, closeMenu]);

  // ── Close on resize to desktop ──
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && mobileOpen) {
        setMobileOpen(false);
        setMenuState('hidden');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileOpen]);

  const handleLinkClick = useCallback(() => {
    if (mobileOpen) closeMenu();
  }, [mobileOpen, closeMenu]);

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        {/* ── Logo ── */}
        <a href="#home" className="navbar__logo" aria-label="EduNexon Home">
          <span className="navbar__logo-text">EduNexon</span>
        </a>

        {/* ── Desktop Links ── */}
        <ul className="navbar__links">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === '#home'
              ? (activeHash === '#home' || activeHash === '')
              : activeHash === link.href;
            return (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className={`navbar__link ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* ── Desktop CTA ── */}
        <div className="navbar__cta-wrapper">
          <a href="#contact" className="navbar__cta">
            Get Demo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* ── Hamburger Button ── */}
        <button
          className={`navbar__hamburger${mobileOpen ? ' active' : ''}`}
          onClick={toggleMenu}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {(mobileOpen || menuState === 'closing') && (
        <>
          {/* Backdrop */}
          <div
            className={`navbar__mobile-backdrop${menuState === 'closing' ? ' closing' : ''}`}
            onClick={closeMenu}
            aria-hidden="true"
          />

          {/* Slide-in Panel */}
          <div
            id="mobile-menu"
            className={`navbar__mobile-overlay${menuState === 'closing' ? ' closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <ul className="navbar__mobile-links">
              {NAV_LINKS.map((link) => {
                const isActive = link.href === '#home'
                  ? (activeHash === '#home' || activeHash === '')
                  : activeHash === link.href;
                return (
                  <li key={link.label} className="navbar__mobile-link-item">
                    <a
                      href={link.href}
                      className={`navbar__mobile-link ${isActive ? 'active' : ''}`}
                      onClick={handleLinkClick}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="navbar__mobile-divider" />

            <div className="navbar__mobile-cta-wrapper">
              <a href="#contact" className="navbar__mobile-cta" onClick={handleLinkClick}>
                Get Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
