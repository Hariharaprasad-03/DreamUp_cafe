import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`} id="menu-header">
        <div className="header__left">
          {/* Hamburger (mobile) */}
          <button
            className={`header__menu-btn ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="hamburger-menu"
          >
            <span className="header__menu-line" />
            <span className="header__menu-line" />
            <span className="header__menu-line" />
          </button>

          {/* Logo */}
          <img
            className="header__logo"
            src="/images/logo.png"
            alt="Dream Up Cafe"
            onClick={() => navigate('/')}
            style={{ cursor: 'pointer' }}
          />
          <span className="header__brand">Dream Up Cafe</span>
        </div>

        {/* Desktop Nav Links (inside overlay on mobile) */}
        <nav className={`header__nav-overlay ${menuOpen ? 'open' : ''}`}>
          <a className="header__nav-link" onClick={() => scrollTo('normal-menu')} role="button">Menu</a>
          <a className="header__nav-link" onClick={() => scrollTo('party-orders')} role="button">Party Orders</a>
          <a className="header__nav-link" onClick={() => scrollTo('bestsellers')} role="button">Bestsellers</a>
          <a className="header__nav-link" onClick={() => scrollTo('footer')} role="button">Contact</a>
        </nav>

        <div className="header__right">
          <button className="header__icon-btn" aria-label="Search" id="search-btn">🔍</button>
          <button className="header__icon-btn" aria-label="Profile" id="profile-btn">👤</button>
        </div>
      </header>

      {/* Bottom Nav (Mobile) */}
      <nav className="bottom-nav" id="bottom-nav">
        <button className="bottom-nav__item active" onClick={() => scrollTo('menu-hero-banner')}>
          <span className="bottom-nav__icon">🏠</span>
          <span className="bottom-nav__label">Home</span>
        </button>
        <button className="bottom-nav__item" onClick={() => scrollTo('normal-menu')}>
          <span className="bottom-nav__icon">🍫</span>
          <span className="bottom-nav__label">Menu</span>
        </button>
        <button className="bottom-nav__item" onClick={() => scrollTo('bestsellers')}>
          <span className="bottom-nav__icon">⭐</span>
          <span className="bottom-nav__label">Best</span>
        </button>
        <button className="bottom-nav__item" onClick={() => scrollTo('footer')}>
          <span className="bottom-nav__icon">📞</span>
          <span className="bottom-nav__label">Contact</span>
        </button>
      </nav>
    </>
  );
}
