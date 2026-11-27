import Pattern from './Pattern.jsx';

/** Scripture / hadith callout card. tone "light" (cream) or "dark" (forest). */
export default function Quote({ text, note, source, tone = 'light', className = '' }) {
  const dark = tone === 'dark';
  return (
    <figure className={`quote quote--${dark ? 'dark' : 'light'} ${className}`}>
      <Pattern className="bg-layer bg-layer--back quote__pattern" opacity={dark ? 0.12 : 0.07} />
      <blockquote className="quote__text">
        <span className="quote__mark quote__mark--open">{'“'}</span>
        {text}
        <span className="quote__mark quote__mark--close">{'”'}</span>
      </blockquote>
      {note && <p className="quote__note">{note}</p>}
      <figcaption className="label quote__source">{source}</figcaption>
    </figure>
  );
}
