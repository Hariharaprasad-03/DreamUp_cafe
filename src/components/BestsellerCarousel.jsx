import { useScrollReveal } from '../hooks/useScrollReveal';
import ProductCard from './ProductCard';
import './BestsellerCarousel.css';

export default function BestsellerCarousel({ products }) {
  const ref = useScrollReveal(0.1);

  return (
    <section className="bestseller-section reveal" id="bestsellers" ref={ref}>
      <div className="bestseller-section__header">
        <h2 className="bestseller-section__title">⭐ Fan Favorites</h2>
        <p className="bestseller-section__subtitle">Our most loved treats — tried, tested, and devoured!</p>
      </div>

      <div className="bestseller-carousel">
        {products.map((product) => (
          <div className="bestseller-carousel__item" key={product.id}>
            <ProductCard product={product} variant="bestseller" />
          </div>
        ))}
      </div>
    </section>
  );
}
