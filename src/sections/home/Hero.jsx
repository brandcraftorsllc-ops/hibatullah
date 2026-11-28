import { Link } from 'react-router-dom';
import { preload } from 'react-dom';
import DonateLink from '../../components/DonateLink.jsx';
import Icon from '../../components/Icon.jsx';
import { images } from '../../assets/images/index.js';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../../config.js';
import { facts, heroBackground, site } from '../../data/site.js';
import '../../styles/hero.css';

/**
 * Home hero: full-width background photograph with a soft light overlay and
 * all content centered. The photo is set in src/data/site.js (heroBackground).
 */
export default function Hero() {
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
    <section
      id="home"
      className="hero"
      style={{ '--hero-bg-sm': `url(${small})`, '--hero-bg-lg': `url(${large})` }}
    >
      <div className="hero__overlay" aria-hidden="true" />
      <div className="wrap hero__content">
        <p className="hero__salam">Assalamu Alaikum</p>
        <h1 className="hero__title h-display">
          Every child is <em>a gift.</em> Help us give them a home.
        </h1>
        <p className="hero__lead">
          A fully residential home in {site.location} where {facts.children} orphaned children live, learn the
          Quran, and are fed three meals a day.
        </p>
        <div className="hero__actions">
          <DonateLink className="btn btn--primary">
            <Icon name="heart" />
            Donate Now
          </DonateLink>
          <Link to="/sponsor-an-orphan" className="btn btn--secondary">
            Sponsor an Orphan
          </Link>
        </div>
        {SHOW_CONFIRMED_OPTIONAL_GIVING && <DonateLink className="text-link hero__zakat">Give Zakat</DonateLink>}
      </div>
    </section>
  );
}
