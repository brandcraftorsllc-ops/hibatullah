import { Link } from 'react-router-dom';
import Img from '../../components/Img.jsx';
import Pattern from '../../components/Pattern.jsx';
import Lantern from '../../components/Lantern.jsx';
import Bismillah from '../../components/Bismillah.jsx';
import Icon from '../../components/Icon.jsx';
import QuickGive from './QuickGive.jsx';
import { useDonation } from '../../context/DonationContext.jsx';
import { blessing, monthlyNudge, site, trustBadges } from '../../data/site.js';

// Floating "hope" dots released after a successful gift.
const HOPE_DOTS = [
  { left: '22%', top: '58%', dx: '-14px', delay: '0s' },
  { left: '34%', top: '70%', dx: '8px', delay: '0.5s' },
  { left: '48%', top: '52%', dx: '-6px', delay: '1.1s' },
  { left: '61%', top: '74%', dx: '16px', delay: '0.3s' },
  { left: '72%', top: '60%', dx: '-10px', delay: '1.6s' },
  { left: '83%', top: '68%', dx: '12px', delay: '0.9s' },
  { left: '15%', top: '76%', dx: '6px', delay: '1.9s' },
];

const TAGS = ['A safe home', 'Daily meals', 'School & faith'];

export default function Hero() {
  const { openDonation, pulse } = useDonation();
  return (
    <section id="home" className="hero">
      <div className="hero__bg">
        <Img
          name="hero"
          alt="Children walking together toward their school at golden hour"
          className="img--fill animate-kenburns"
          sizes="100vw"
          priority
        />
        <div className="hero__shade hero__shade--x" />
        <div className="hero__shade hero__shade--y" />
        <Pattern className="bg-layer hero__pattern" opacity={0.08} variant="star" />
      </div>

      {pulse > 0 && (
        <div key={pulse} className="hero__hope" aria-hidden="true">
          {HOPE_DOTS.map((d, i) => (
            <span key={i} className="hope-dot" style={{ left: d.left, top: d.top, '--dx': d.dx, animationDelay: d.delay }} />
          ))}
        </div>
      )}

      <div className="wrap hero__inner">
        <div className="hero__crown">
          <Lantern className="hero__lantern" glow={pulse > 0 ? 0.95 : 0.5} />
          <div className="hero__basmala">
            <Bismillah className="hero__arabic" />
            <div className="hero__flourish">
              <span className="hero__flourish-line hero__flourish-line--l" />
              <Icon name="star" className="hero__flourish-star" />
              <span className="hero__flourish-line hero__flourish-line--r" />
            </div>
          </div>
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="label hero__greeting">
              <span className="hero__greeting-salam">Assalamu Alaikum</span>
              <span className="hero__dot">·</span>
              <span>{site.name}</span>
              <span className="hero__dot">·</span>
              <span className="hero__greeting-city">{site.city}</span>
            </p>
            <h1 className="hero__title">
              Every child is <em>a gift.</em> Help us give them a home.
            </h1>
            <p className="hero__lead">
              Food, education, faith and love for orphaned children, made possible by people like you.
            </p>
            <div className="hero__actions">
              <button type="button" onClick={() => openDonation()} className="btn-saffron">
                Donate Now
              </button>
              <Link to="/sponsor-an-orphan" className="btn-glass">
                Sponsor an Orphan
              </Link>
            </div>
            <button type="button" onClick={() => openDonation({ fund: 'Zakat' })} className="hero__zakat">
              <Icon name="star" className="i-3-5 hero__zakat-star" />
              Give Zakat
            </button>
            <div className="hero__tags">
              {TAGS.flatMap((t, i) => [
                i > 0 && <span key={`dot-${t}`} className="hero__tag-dot" aria-hidden="true" />,
                <span key={t}>{t}</span>,
              ])}
            </div>
          </div>

          <div className="hero__aside">
            <div className="hero__aside-glow" aria-hidden="true" />
            <QuickGive className="hero__quick" />
            <div className="hero__badges">
              {trustBadges.map((b) => (
                <span key={b} className="hero__badge">
                  <Icon name="check" className="i-3 hero__badge-check" />
                  {b}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openDonation({ frequency: 'monthly', amount: 10, fund: 'Orphan Sponsorship' })}
              className="hero__monthly"
            >
              <span className="hero__monthly-text">{monthlyNudge}</span>
              <span className="hero__monthly-cta">Give Monthly</span>
            </button>
            <p className="hero__blessing">{blessing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
