import { Link } from 'react-router-dom';
import Pattern from './Pattern.jsx';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';
import { useDonation } from '../context/DonationContext.jsx';
import { site } from '../data/site.js';
import '../styles/cta.css';

/** Closing call to action shared by the Home and About pages. */
export default function ClosingCTA({ title = 'Be the reason a child smiles today.' }) {
  const { openDonation } = useDonation();
  return (
    <section className="cta section--isolate bg-forest">
      <Pattern className="bg-layer cta__pattern" opacity={0.16} variant="star" />
      <div className="cta__glow" aria-hidden="true" />
      <div className="wrap wrap--3xl cta__inner">
        <Eyebrow tone="gold" ornament="crescent" center>Give with an open hand</Eyebrow>
        <h2 className="cta__title">{title}</h2>
        <p className="cta__text">
          Your Zakat, Sadaqah and sponsorship keep our children fed, in school and surrounded by people who love them, in {site.city}.
        </p>
        <div className="cta__actions">
          <button type="button" onClick={() => openDonation()} className="btn-saffron">
            <Icon name="heart" className="i-4" />
            Donate Now
          </button>
          <Link to="/sponsor-an-orphan" className="btn-glass">
            Sponsor an Orphan
          </Link>
        </div>
      </div>
    </section>
  );
}
