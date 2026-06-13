import { useScrollReveal } from '../hooks/useScrollReveal';
import './ImageBanner.css';

export default function ImageBanner({ image, text, subtitle, overlayType = 'dark' }) {
  const ref = useScrollReveal(0.2);

  return (
    <div className="image-banner reveal" ref={ref}>
      <img
        className="image-banner__img"
        src={image}
        alt={text || 'Dream Up Cafe'}
        loading="lazy"
      />
      <div className={`image-banner__overlay image-banner__overlay--${overlayType}`}>
        <h2 className="image-banner__text">
          {text}
          {subtitle && <em>{subtitle}</em>}
        </h2>
      </div>
    </div>
  );
}
