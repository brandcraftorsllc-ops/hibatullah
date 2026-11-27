import { Link } from 'react-router-dom';
import Pattern from '../../components/Pattern.jsx';
import Slideshow from '../../components/Slideshow.jsx';
import DonateLink from '../../components/DonateLink.jsx';
import Icon from '../../components/Icon.jsx';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../../config.js';
import { facts, heroSlides, site } from '../../data/site.js';

/** Home hero: welcome, headline, two actions, and an arch-framed photo slideshow. */
export default function Hero() {
  return (
    <section id="home" className="hero section--clip">
      <Pattern className="bg-layer bg-layer--back" opacity={0.22} variant="star" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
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
          {SHOW_CONFIRMED_OPTIONAL_GIVING && (
            <DonateLink className="text-link hero__zakat">Give Zakat</DonateLink>
          )}
        </div>

        <figure className="hero__media">
          <div className="arch hero__arch">
            <Slideshow slides={heroSlides} label="Photos of Hibatullah Orphanage" />
          </div>
          <figcaption className="hero__caption">
            <Icon name="mapPin" className="i-4" />
            {site.name}, {site.location}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
