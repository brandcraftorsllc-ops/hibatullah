import usePresence from '../hooks/usePresence.js';
import AppLink from './AppLink.jsx';
import DonateLink from './DonateLink.jsx';
import Icon from './Icon.jsx';
import { nav, site } from '../data/site.js';

/** Dropdown navigation shown below the nav bar on screens narrower than 1024px. */
export default function MobileMenu({ open, onNavigate }) {
  const { mounted, shown } = usePresence(open, 220);
  if (!mounted) return null;
  return (
    <nav id="mobile-menu" aria-label="Mobile" className={`mobile-menu${shown ? ' is-open' : ''}`}>
      <div className="wrap">
        <div className="mobile-menu__panel">
          {nav.map((item) => (
            <AppLink key={item.label} to={item.to} hash={item.hash} onClick={onNavigate} className="mobile-menu__link">
              {item.label}
            </AppLink>
          ))}
          <div className="mobile-menu__actions">
            <DonateLink className="btn btn--primary">Donate Now</DonateLink>
            <a href={site.phoneHref} className="btn btn--secondary">
              <Icon name="phone" />
              Call us
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
