import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import MobileMenu from './MobileMenu.jsx';
import AppLink from './AppLink.jsx';
import DonateLink from './DonateLink.jsx';
import useScrollPast from '../hooks/useScrollPast.js';
import { nav, site } from '../data/site.js';
import '../styles/header.css';

/** Sticky light navigation bar: logo, links, tap-to-call and Donate Now. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollPast(40);
  const location = useLocation();

  // Close the mobile menu whenever the route/hash changes.
  useEffect(() => setMenuOpen(false), [location.key]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap site-header__bar">
        <Link to="/" className="site-header__brand" aria-label="Hibatullah Orphanage, home">
          <Logo markSize={34} />
        </Link>
        <nav className="site-header__nav" aria-label="Main">
          {nav.map((item) => (
            <AppLink key={item.label} to={item.to} hash={item.hash} className="site-header__link">
              {item.label}
            </AppLink>
          ))}
        </nav>
        <div className="site-header__actions">
          <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`} className="site-header__call">
            <Icon name="phone" className="i-4" />
            <span className="site-header__call-number">{site.phoneDisplay}</span>
          </a>
          <DonateLink className="btn btn--primary site-header__donate">Donate Now</DonateLink>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="site-header__toggle"
          >
            <Icon name={menuOpen ? 'x' : 'menu'} className="i-5" />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
