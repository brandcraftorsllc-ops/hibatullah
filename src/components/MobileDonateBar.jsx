import Icon from './Icon.jsx';
import useScrollPast from '../hooks/useScrollPast.js';
import { useDonation } from '../context/DonationContext.jsx';
import { site } from '../data/site.js';

const pastHero = () => window.innerHeight * 0.72;

/** Sticky Donate / Call bar for touch layouts, revealed after scrolling past the hero. */
export default function MobileDonateBar() {
  const { openDonation } = useDonation();
  const visible = useScrollPast(pastHero);
  return (
    <div className={`donate-bar${visible ? ' is-visible' : ''}`} aria-hidden={!visible} inert={visible ? undefined : true}>
      <div className="glass donate-bar__inner">
        <button type="button" onClick={() => openDonation()} className="btn-saffron donate-bar__donate">
          Donate
        </button>
        <a href={site.phoneHref} className="donate-bar__call">
          <Icon name="phone" className="i-4" />
          Call
        </a>
      </div>
    </div>
  );
}
