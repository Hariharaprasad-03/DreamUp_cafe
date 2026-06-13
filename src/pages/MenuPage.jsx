import { useEffect } from 'react';
import Header from '../components/Header';
import CategorySection from '../components/CategorySection';
import ImageBanner from '../components/ImageBanner';
import BestsellerCarousel from '../components/BestsellerCarousel';
import Footer from '../components/Footer';
import { products } from '../data/products';
import './MenuPage.css';

export default function MenuPage() {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="menu-page">
      <Header />

      {/* Hero Banner */}
      <section className="menu-hero" id="menu-hero-banner">
        <span className="menu-hero__bg-text">DREAM UP</span>
        <div className="menu-hero__content">
          <h1 className="menu-hero__title">Our Delicious Menu</h1>
          <div className="menu-hero__underline" />
        </div>
      </section>

      {/* Normal Menu */}
      <CategorySection
        id="normal-menu"
        title="🍫 Everyday Treats"
        subtitle="Our signature collection — perfect for any craving"
        products={products.normal}
        variant="normal"
      />

      {/* Image Banner #1 */}
      <ImageBanner
        image="/images/banner-1.jpg"
        text="Every bite is a dream"
        subtitle="— handcrafted with love"
        overlayType="dark"
      />

      {/* Party Orders */}
      <CategorySection
        id="party-orders"
        title="🎉 Celebrate with Us"
        subtitle="Party boxes & bulk orders — made to share the joy"
        products={products.partyOrders}
        variant="party"
        alt={true}
        showEnquire={true}
      />

      {/* Image Banner #2 */}
      <ImageBanner
        image="/images/banner-2.jpg"
        text="Made with love, served with joy"
        overlayType="primary"
      />

      {/* Bestsellers */}
      <BestsellerCarousel products={products.bestsellers} />

      {/* Image Banner #3 */}
      <ImageBanner
        image="/images/banner-3.jpg"
        text="Order yours today!"
        subtitle="DM us on Instagram or WhatsApp"
        overlayType="dark"
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
