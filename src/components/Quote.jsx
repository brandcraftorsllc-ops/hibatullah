import Pattern from './Pattern.jsx';
import IslamicText from './IslamicText.jsx';

/** Quran / Hadith card with its source. tone "light" (mist) or "dark" (navy). */
export default function Quote({ text, source, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <figure className={`quote quote--${dark ? 'dark' : 'light'} ${className}`}>
      <Pattern className="bg-layer bg-layer--back quote__pattern" opacity={dark ? 0.18 : 0.35} />
      <blockquote className="quote__text">
        <span className="quote__mark quote__mark--open">{'“'}</span>
        <IslamicText text={text} />
        <span className="quote__mark quote__mark--close">{'”'}</span>
      </blockquote>
      <figcaption className="label quote__source"><IslamicText text={source} /></figcaption>
    </figure>
  );
}
