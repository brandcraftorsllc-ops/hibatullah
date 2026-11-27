import { useCallback, useState } from 'react';
import { imageMeta } from '../data/imageMeta.js';

/**
 * Responsive WebP image that fills its wrapper (object-fit cover/contain),
 * with a blurred placeholder until the full image has loaded.
 * `name` is a key of imageMeta (hero, hands, meal, ...).
 */
export default function Img({ name, alt, className = '', fit = 'cover', sizes = '100vw', priority = false, style }) {
  const meta = imageMeta[name];
  const [loaded, setLoaded] = useState(false);
  // Images served from cache can finish before React attaches onLoad.
  const checkComplete = useCallback((el) => {
    if (el && el.complete && el.naturalWidth) setLoaded(true);
  }, []);
  if (!meta) return null;
  const largest = meta.widths[meta.widths.length - 1];
  const srcSet = meta.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ');
  return (
    <span className={`img ${className}`} style={style}>
      <span className="img__inner">
        {!loaded && (
          <img
            src={meta.placeholder}
            alt=""
            aria-hidden="true"
            className="img__ph"
            style={{ objectFit: fit === 'contain' ? 'contain' : 'cover' }}
          />
        )}
        <img
          ref={checkComplete}
          src={`/images/${name}-${largest}.webp`}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={meta.width}
          height={meta.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className={`img__main img__main--${fit}`}
          onLoad={() => setLoaded(true)}
        />
      </span>
    </span>
  );
}
