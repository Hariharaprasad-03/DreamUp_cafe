import './ProductCard.css';

export default function ProductCard({ product, variant = 'normal' }) {
  const { name, price, image, minOrder, rating } = product;

  // Emoji placeholders for different product types
  const placeholderEmojis = ['🍫', '🎂', '🧁', '🍰', '🍪', '🍩'];
  const randomEmoji = placeholderEmojis[product.id % placeholderEmojis.length];

  return (
    <div className="product-card" id={`product-${product.id}`}>
      {/* Badges */}
      {variant === 'party' && minOrder && (
        <span className="product-card__badge product-card__badge--min-order">
          Min: {minOrder} {minOrder > 1 ? 'boxes' : 'box'}
        </span>
      )}
      {variant === 'bestseller' && (
        <span className="product-card__badge product-card__badge--bestseller">
          ★ Bestseller
        </span>
      )}

      {/* Image */}
      <div className="product-card__image-wrapper">
        {image && !image.includes('placeholder') ? (
          <img
            className="product-card__image"
            src={image}
            alt={name}
            loading="lazy"
          />
        ) : (
          <div className="product-card__placeholder">
            {randomEmoji}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="product-card__info">
        <h3 className="product-card__name">{name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="product-card__price">₹{price}</span>
          {variant === 'bestseller' && rating && (
            <span className="product-card__rating">⭐ {rating}</span>
          )}
        </div>
      </div>
    </div>
  );
}
