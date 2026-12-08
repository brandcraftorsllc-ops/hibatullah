import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import MobileMenu from './MobileMenu.jsx';
import NavItem from './NavItem.jsx';
import DonateLink from './DonateLink.jsx';
import useScrollPast from '../hooks/useScrollPast.js';
import { navMore, navPrimary, site } from '../data/site.js';
import '../styles/header.css';

/** Sticky light navigation bar: logo, links, tap-to-call and Donate Now. */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const scrolled = useScrollPast(40);
  const location = useLocation();
  const moreId = useId();
  const moreRef = useRef(null);

  // Close menus whenever the route/hash changes.
  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.key]);

  // Close the ⋯ menu on outside click or Escape.
  useEffect(() => {
    if (!moreOpen) return undefined;
    const onPointer = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap site-header__bar">
        <Link to="/" className="site-header__brand" aria-label="Hibatullah Orphanage, home">
          <Logo markSize={34} />
        </Link>
        <nav className="site-header__nav" aria-label="Main">
          {navPrimary.map((item) => (
            <NavItem key={item.label} item={item} className="site-header__link" />
          ))}
          <div className="site-header__more" ref={moreRef}>
            <button
              type="button"
              className={`site-header__more-btn${moreOpen ? ' is-open' : ''}`}
              aria-expanded={moreOpen}
              aria-controls={moreId}
              aria-haspopup="menu"
              aria-label="More pages"
              onClick={() => setMoreOpen((o) => !o)}
            >
              <Icon name="moreHorizontal" className="i-5" />
            </button>
            {moreOpen && (
              <div id={moreId} className="site-header__more-menu" role="menu">
                {navMore.map((item) => (
                  <NavItem
                    key={item.label}
                    item={item}
                    className="site-header__more-link"
                    onClick={() => setMoreOpen(false)}
                  />
                ))}
              </div>
            )}
          </div>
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
