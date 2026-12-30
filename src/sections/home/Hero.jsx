import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { preload } from 'react-dom';
import DonateLink from '../../components/DonateLink.jsx';
import Icon from '../../components/Icon.jsx';
import { images } from '../../assets/images/index.js';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../../config.js';
import { facts, heroBackground, site } from '../../data/site.js';
import '../../styles/hero.css';

/**
 * Home hero: one full screen, starting behind the header. Full-width background photograph with a soft light overlay and
 * all content centered. The photo is set in src/data/site.js (heroBackground).
 */
export default function Hero() {
  const spaceRef = useRef(null);
  // The bars above change height when their text wraps, so measure them.
  useLayoutEffect(() => {
    const space = spaceRef.current;
    const measure = () => space.style.setProperty('--hero-chrome', `${space.offsetTop}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  const bg = images[heroBackground.image];
  const [small] = bg.srcSet.find(([, w]) => w >= 800) || bg.srcSet[0];
  const [large] = bg.srcSet[bg.srcSet.length - 1];

  // The hero photo is the largest thing on screen: start loading it immediately.
  preload(large, {
    as: 'image',
    fetchPriority: 'high',
    imageSrcSet: `${small} 800w, ${large} ${bg.width}w`,
    imageSizes: '100vw',
  });

  return (
    <div ref={spaceRef} className="hero-space">
      <section
        id="home"
        className="hero"
        style={{ '--hero-bg-sm': `url(${small})`, '--hero-bg-lg': `url(${large})` }}
      >
        <div className="hero__overlay" aria-hidden="true" />
        <div className="wrap hero__content">
          <h1 className="hero__title h-display">
            A child is waiting for <em>someone like you.</em>
          </h1>
          <p className="hero__lead">
            At Hibatullah in {site.locationShort}, {facts.children}+ orphaned and destitute children find a safe home,
            Qur’an memorization, Tarbiyah, and modern education — for ${facts.sponsorMonthly} a month.
          </p>
          <div className="hero__actions">
            <DonateLink className="btn btn--primary">
              <Icon name="heart" />
              Donate Now
            </DonateLink>
            <Link to="/sponsor-an-orphan" className="btn btn--secondary">
              Sponsor a Child
            </Link>
          </div>
          {SHOW_CONFIRMED_OPTIONAL_GIVING && <DonateLink className="text-link hero__zakat">Give Zakat</DonateLink>}
        </div>
      </section>
    </div>
  );
}
