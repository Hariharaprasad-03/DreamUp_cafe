import { useNavigate } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <>
      {/* ===== FULL-SCREEN HERO ===== */}
      <section className="hero" id="hero">
        <div className="hero__background" />

        {/* Decorative Particles */}
        <div className="hero__particles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="hero__particle" />
          ))}
        </div>

        <div className="hero__content">
          {/* Logo */}
          <div className="hero__logo-wrapper">
            <img
              className="hero__logo"
              src="/images/logo.png"
              alt="Dream Up Cafe Logo"
            />
          </div>

          {/* Text Content */}
          <div className="hero__text">
            <p className="hero__tagline-small">Indulge Joyfully</p>
            <h1 className="hero__tagline">
              <span>Dream with Desserts</span>
            </h1>

            {/* CTA */}
            <button
              className="hero__cta"
              id="cta-order-now"
              onClick={() => navigate('/menu')}
            >
              Order Now
            </button>
          </div>
        </div>

        {/* Scroll Chevron */}
        <div className="hero__scroll">
          <div className="hero__scroll-icon">
            <svg viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS STRIP ===== */}
      <section className="highlights" id="highlights">
        <div className="highlights__row">
          <div className="highlights__card">
            <div className="highlights__icon">🍫</div>
            <div className="highlights__label">Fresh Daily</div>
          </div>
          <div className="highlights__card">
            <div className="highlights__icon">🎉</div>
            <div className="highlights__label">Party Orders</div>
          </div>
          <div className="highlights__card">
            <div className="highlights__icon">❤️</div>
            <div className="highlights__label">100% Handmade</div>
          </div>
        </div>
      </section>

      {/* ===== MINI FOOTER ===== */}
      <footer className="hero-footer">
        <div className="hero-footer__socials">
          <a href="#" className="hero-footer__social-link" aria-label="Instagram">📷</a>
          <a href="#" className="hero-footer__social-link" aria-label="WhatsApp">💬</a>
          <a href="#" className="hero-footer__social-link" aria-label="Facebook">📘</a>
        </div>
        <p className="hero-footer__copy">© 2026 Dream Up Cafe. All rights reserved.</p>
      </footer>
    </>
  );
}
