import { useCallback, useEffect, useState } from 'react';
import Img from './Img.jsx';
import Icon from './Icon.jsx';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Small accessible auto-advancing slideshow (cross-fade).
 * - Previous / next / pause buttons and slide dots, all keyboard operable.
 * - Pauses while hovered or focused; never auto-advances with reduced motion.
 * slides: [{ image, alt }]  (image = key in src/assets/images)
 */
export default function Slideshow({ slides, label, interval = 5000, className = '', sizes = '(min-width: 1024px) 460px, 90vw' }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const count = slides.length;

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  useEffect(() => {
    if (!playing || hovered || count < 2) return undefined;
    const t = setTimeout(() => go(index + 1), interval);
    return () => clearTimeout(t);
  }, [playing, hovered, index, interval, go, count]);

  return (
    <div
      className={`slideshow ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false);
      }}
    >
      <div className="slideshow__viewport" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((s, i) => (
          <div
            key={s.image + i}
            className={`slideshow__slide${i === index ? ' is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
          >
            <Img name={s.image} alt={s.alt} className="img--fill" sizes={sizes} priority={i === 0} />
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="slideshow__controls">
          <button type="button" className="slideshow__btn" onClick={() => go(index - 1)} aria-label="Previous photo">
            <Icon name="chevronLeft" className="i-4" />
          </button>
          <div className="slideshow__dots">
            {slides.map((s, i) => (
              <button
                key={s.image + i}
                type="button"
                className={`slideshow__dot${i === index ? ' is-active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          <button type="button" className="slideshow__btn" onClick={() => go(index + 1)} aria-label="Next photo">
            <Icon name="chevronRight" className="i-4" />
          </button>
          <button
            type="button"
            className="slideshow__btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          >
            <Icon name={playing ? 'pause' : 'play'} className="i-3-5" />
          </button>
        </div>
      )}
    </div>
  );
}
