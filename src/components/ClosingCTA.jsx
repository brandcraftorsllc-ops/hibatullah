import { Link } from 'react-router-dom';
import Pattern from './Pattern.jsx';
import Eyebrow from './Eyebrow.jsx';
import Icon from './Icon.jsx';
import DonateLink from './DonateLink.jsx';
import { facts, site } from '../data/site.js';
import '../styles/cta.css';

/**
 * Closing call to action band used at the end of every page.
 * secondary: "sponsor" (Sponsor an Orphan link) or "call" (tap-to-call).
 */
export default function ClosingCTA({
  eyebrow = 'Give with an open hand',
  title = 'Be the reason a child smiles today.',
  text = `Your gift keeps ${facts.children} children in ${site.location} fed, learning and safe at home.`,
  secondary = 'sponsor',
}) {
  return (
    <section className="cta section section--clip bg-blue">
      <Pattern className="bg-layer pattern--on-dark" opacity={0.12} variant="star" />
      <div className="wrap wrap--3xl cta__inner">
        <Eyebrow light center>{eyebrow}</Eyebrow>
        <h2 className="cta__title">{title}</h2>
        {text && <p className="cta__text">{text}</p>}
        <div className="cta__actions">
          <DonateLink className="btn btn--light">
            <Icon name="heart" />
            Donate Now
          </DonateLink>
          {secondary === 'call' ? (
            <a href={site.phoneHref} className="btn btn--outline-light">
              <Icon name="phone" />
              Call Us
            </a>
          ) : (
            <Link to="/sponsor-an-orphan" className="btn btn--outline-light">
              Sponsor an Orphan
            </Link>
          )}
        </div>
        {secondary === 'call' && (
          <p className="cta__meta">
            {site.contactName} · <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </p>
        )}
      </div>
    </section>
  );
}
