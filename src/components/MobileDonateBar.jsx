import Icon from './Icon.jsx';
import DonateLink from './DonateLink.jsx';
import useScrollPast from '../hooks/useScrollPast.js';
import { site } from '../data/site.js';

const pastTop = () => window.innerHeight * 0.5;

/** Sticky Donate / Call bar on phones and tablets, shown once the visitor starts scrolling. */
export default function MobileDonateBar() {
  const visible = useScrollPast(pastTop);
  return (
    <div className={`donate-bar${visible ? ' is-visible' : ''}`} aria-hidden={!visible} inert={visible ? undefined : true}>
      <div className="donate-bar__inner">
        <DonateLink className="btn btn--primary donate-bar__btn">
          <Icon name="heart" />
          Donate
        </DonateLink>
        <a href={site.phoneHref} className="btn btn--secondary donate-bar__btn">
          <Icon name="phone" />
          Call
        </a>
      </div>
    </div>
  );
}
