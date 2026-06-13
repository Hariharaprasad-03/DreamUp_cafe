import { useNavigate } from 'react-router-dom';
import { contactInfo } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Footer.css';

export default function Footer() {
  const navigate = useNavigate();
  const ref = useScrollReveal(0.1);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer reveal" id="footer" ref={ref}>
      <div className="footer__grid">
        {/* About */}
        <div className="footer__section">
          <img
            className="footer__about-logo"
            src="/images/logo.png"
            alt="Dream Up Cafe"
          />
          <h3 className="footer__section-title">About Us</h3>
          <p className="footer__about-text">
            Dream Up Cafe is your go-to destination for handcrafted brownies, cakes, and
            desserts. We believe every bite should be a dreamy experience — made fresh daily
            with love and the finest ingredients.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer__section">
          <h3 className="footer__section-title">Quick Links</h3>
          <div className="footer__links">
            <a className="footer__link" onClick={() => navigate('/')} role="button">Home</a>
            <a className="footer__link" onClick={() => scrollTo('normal-menu')} role="button">Menu</a>
            <a className="footer__link" onClick={() => scrollTo('party-orders')} role="button">Party Orders</a>
            <a className="footer__link" onClick={() => scrollTo('bestsellers')} role="button">Bestsellers</a>
          </div>
        </div>

        {/* Contact */}
        <div className="footer__section">
          <h3 className="footer__section-title">Contact</h3>
          <div className="footer__contact-item">
            <span className="footer__contact-icon">📞</span>
            <span>{contactInfo.phone}</span>
          </div>
          <div className="footer__contact-item">
            <span className="footer__contact-icon">✉️</span>
            <span>{contactInfo.email}</span>
          </div>
          <div className="footer__contact-item">
            <span className="footer__contact-icon">📍</span>
            <span>{contactInfo.address}</span>
          </div>
        </div>

        {/* Social */}
        <div className="footer__section">
          <h3 className="footer__section-title">Follow Us</h3>
          <p className="footer__about-text" style={{ marginBottom: 12 }}>
            Stay connected for offers, new flavors, and dreamy dessert drops!
          </p>
          <div className="footer__socials">
            <a href="#" className="footer__social-link" aria-label="Instagram">📷</a>
            <a href="#" className="footer__social-link" aria-label="WhatsApp">💬</a>
            <a href="#" className="footer__social-link" aria-label="Facebook">📘</a>
            <a href="#" className="footer__social-link" aria-label="YouTube">🎬</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer__bottom">
        <p className="footer__copyright">© 2026 Dream Up Cafe. All rights reserved.</p>
        <p className="footer__made-with">Made with ❤️ and lots of chocolate</p>
      </div>
    </footer>
  );
}
