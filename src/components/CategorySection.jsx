import { useScrollReveal } from '../hooks/useScrollReveal';
import ProductCard from './ProductCard';
import './CategorySection.css';

export default function CategorySection({
  id,
  title,
  subtitle,
  products,
  variant = 'normal',
  alt = false,
  showEnquire = false,
}) {
  const ref = useScrollReveal(0.1);

  return (
    <section
      className={`category-section ${alt ? 'category-section--alt' : ''} reveal`}
      id={id}
      ref={ref}
    >
      <div className="category-section__header">
        <h2 className="category-section__title">{title}</h2>
        {subtitle && <p className="category-section__subtitle">{subtitle}</p>}
      </div>

      <div className="category-section__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} variant={variant} />
        ))}
      </div>

      {showEnquire && (
        <a
          className="category-section__enquire"
          href="https://wa.me/919876543210?text=Hi! I'd like to enquire about party orders."
          target="_blank"
          rel="noopener noreferrer"
        >
          📩 Enquire for Party Orders
        </a>
      )}
    </section>
  );
}
