import DonateLink from '../../components/DonateLink.jsx';
import AppLink from '../../components/AppLink.jsx';
import Icon from '../../components/Icon.jsx';
import Img from '../../components/Img.jsx';
import { SectionHead } from '../../components/ContentSections.jsx';
import { facts, site, sponsorPlans } from '../../data/site.js';
import '../../styles/sponsor.css';

const fullPlan = sponsorPlans.find((plan) => plan.featured);

/** Starts a monthly Stripe subscription for one of the sponsorship packages. */
export function SponsorButton({ plan = fullPlan, className = 'btn btn--primary', children }) {
  return (
    <DonateLink className={className} amount={plan.amount} monthly note={`${plan.label} – ${plan.students}`}>
      {children}
    </DonateLink>
  );
}

/** Heading, price and photo collage. */
export function SponsorHero() {
  return (
    <section className="sp-hero">
      <div className="wrap sp-hero__grid">
        <div className="sp-hero__copy">
          <p className="sh__eyebrow sh__eyebrow--start">Child sponsorship program</p>
          <h1 className="page-hero__title sp-hero__title">
            Sponsor an orphaned child for <em>${facts.sponsorMonthly} a month</em>.
          </h1>
          <p className="sp-hero__lead">
            Full sponsorship gives one child at our home in {site.locationShort} a safe place to live, three meals a
            day, Qur’an and school lessons, and healthcare.
          </p>
          <div className="sp-hero__actions">
            <SponsorButton>
              <Icon name="heart" />
              Sponsor a Child
            </SponsorButton>
            <AppLink to="/sponsor-an-orphan" hash="sponsor-packages" className="btn btn--secondary">
              See all options
            </AppLink>
          </div>
        </div>
        <div className="sp-hero__photos">
          <Img
            name="class4"
            alt="Boys reading at their desks at Hibatullah"
            className="sp-hero__photo sp-hero__photo--main"
            sizes="(min-width: 900px) 46vw, 92vw"
            priority
          />
          <Img
            name="hero"
            alt="Teachers with their students in the classroom"
            className="sp-hero__photo"
            sizes="(min-width: 900px) 23vw, 46vw"
            priority
          />
          <Img
            name="quranClass"
            alt="Children seated in rows reading the Qur’an"
            className="sp-hero__photo"
            sizes="(min-width: 900px) 23vw, 46vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}

/** The three monthly sponsorship packages. */
export function SponsorPackages() {
  return (
    <section id="sponsor-packages" className="sec sec--white section--anchor">
      <div className="wrap">
        <SectionHead
          eyebrow="Sponsorship packages"
          title={
            <>
              Choose your <em>sponsorship</em>
            </>
          }
        />
        <ul className="plan-grid">
          {sponsorPlans.map((plan) => (
            <li key={plan.id}>
              <article className={`plan sp-plan${plan.featured ? ' plan--featured' : ''}`}>
                <h3 className="sp-plan__name">
                  {plan.label}
                  <span>{plan.students}</span>
                </h3>
                <p className="plan__price">
                  ${plan.amount}
                  <span> a month</span>
                </p>
                <p className="plan__line">{plan.line}</p>
                <SponsorButton plan={plan} className={`btn btn--block ${plan.featured ? 'btn--primary' : 'btn--secondary'}`}>
                  Sponsor for ${plan.amount} a month
                </SponsorButton>
              </article>
            </li>
          ))}
        </ul>
        <p className="sp-once">
          Prefer to give once?{' '}
          <AppLink to="/donate" className="text-link">
            Make a one-time gift
          </AppLink>
        </p>
      </div>
    </section>
  );
}
