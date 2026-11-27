import Icon from './Icon.jsx';
import IslamicText from './IslamicText.jsx';
import { site, tickerItems } from '../data/site.js';

function TickerItems({ hidden = false }) {
  return (
    <ul className="ticker__list" aria-hidden={hidden || undefined}>
      {tickerItems.map((item) => (
        <li key={item.source} className="ticker__item">
          <span className="ticker__star" aria-hidden="true">✦</span>
          <q className="ticker__text">{item.text}</q>
          <span className="ticker__source">(<IslamicText text={item.source} />)</span>
        </li>
      ))}
      <li className="ticker__item">
        <span className="ticker__star" aria-hidden="true">✦</span>
        <a href={site.phoneHref} className="ticker__phone" tabIndex={hidden ? -1 : undefined}>
          <Icon name="phone" className="i-3-5" />
          Call us: {site.phoneDisplay}
        </a>
      </li>
    </ul>
  );
}

/**
 * Slim looping Hadith / Quran ticker at the very top of every page.
 * Pauses on hover and keyboard focus; with reduced motion it becomes a
 * static, horizontally scrollable strip.
 */
export default function Ticker() {
  return (
    <div className="ticker" role="region" aria-label="Hadith and Quran reminders">
      <div className="ticker__track">
        <TickerItems />
        <TickerItems hidden />
      </div>
    </div>
  );
}
