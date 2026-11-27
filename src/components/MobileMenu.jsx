import usePresence from '../hooks/usePresence.js';
import AppLink from './AppLink.jsx';
import Icon from './Icon.jsx';
import { nav, site } from '../data/site.js';

/** Dropdown navigation shown below the header on screens narrower than 1024px. */
export default function MobileMenu({ open, onNavigate, onDonate }) {
  const { mounted, shown } = usePresence(open, 220);
  if (!mounted) return null;
  return (
    <nav id="mobile-menu" aria-label="Mobile" className={`glass mobile-menu${shown ? ' is-open' : ''}`}>
      {nav.map((item) => (
        <AppLink key={item.label} to={item.to} hash={item.hash} onClick={onNavigate} className="mobile-menu__link">
          {item.label}
        </AppLink>
      ))}
      <div className="mobile-menu__actions">
        <button type="button" onClick={onDonate} className="btn-saffron mobile-menu__donate">
          Donate Now
        </button>
        <a href={site.phoneHref} className="mobile-menu__call">
          <Icon name="phone" className="i-4" />
          Call us
        </a>
      </div>
    </nav>
  );
}
