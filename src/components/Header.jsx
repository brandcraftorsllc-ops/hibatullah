import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import MobileMenu from './MobileMenu.jsx';
import AppLink from './AppLink.jsx';
import useScrollPast from '../hooks/useScrollPast.js';
import { useDonation } from '../context/DonationContext.jsx';
import { nav, site } from '../data/site.js';
import '../styles/header.css';

/** Fixed glass header with desktop nav, call pill, donate button and mobile menu toggle. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollPast(16);
  const { openDonation } = useDonation();
  const location = useLocation();

  // Close the mobile menu whenever the route/hash changes.
  useEffect(() => setMenuOpen(false), [location.key]);

  return (
    <header className="site-header">
      <div className={`glass site-header__bar${scrolled ? ' is-scrolled' : ''}`}>
        <Link to="/" className="site-header__brand" aria-label="Hibatullah Orphanage, home">
          <Logo markSize={32} />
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
          <button type="button" onClick={() => openDonation()} className="btn-saffron site-header__donate">
            Donate Now
          </button>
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
      <MobileMenu open={menuOpen} onNavigate={() => setMenuOpen(false)} onDonate={() => openDonation()} />
    </header>
  );
}
