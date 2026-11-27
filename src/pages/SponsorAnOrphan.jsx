import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import DonateLink from '../components/DonateLink.jsx';
import Icon from '../components/Icon.jsx';
import {
  ClosingBand,
  PageHero,
} from '../components/ContentSections.jsx';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../config.js';
import { faqs, sponsorCovers, sponsorHadith, sponsorPlans, sponsorSteps, sponsorTrust, updatesTrustItem } from '../data/site.js';
import '../styles/site-refresh.css';

export default function SponsorAnOrphan() {
  const trustItems = SHOW_CONFIRMED_OPTIONAL_GIVING ? [...sponsorTrust, updatesTrustItem] : sponsorTrust;

  return (
    <>
      <Seo path="/sponsor-an-orphan" />
      <PageHero
        welcome
        eyebrow="Monthly sponsorship"
        title="Sponsor a child for $30 a month."
        lead={`A fully residential home in Cumilla, Bangladesh where children live, learn and are cared for.`}
        image="meal"
        imageAlt="Children sharing a meal together, seen from behind"
      >
        <DonateLink className="btn btn--primary">Start Sponsoring</DonateLink>
      </PageHero>
      <section className="content-section soft-section sponsor-hadith">
        <div className="wrap"><blockquote>“{sponsorHadith.text}”<cite>{sponsorHadith.source}</cite></blockquote></div>
      </section>
      <section className="content-section">
        <div className="wrap"><div className="section-intro"><p className="eyebrow">What your $30 covers</p><h2>One monthly gift. A child's home, meals and education.</h2></div>
          <div className="sponsor-covers">{sponsorCovers.map((item) => <article key={item.title}><Icon name={item.icon} /><h3>{item.title}</h3><p>{item.line}</p></article>)}</div>
        </div>
      </section>
      <section className="content-section soft-section">
        <div className="wrap"><div className="section-intro"><p className="eyebrow">Giving options</p><h2>Choose how you would like to help.</h2></div>
          <div className="sponsor-plans">{sponsorPlans.map((plan) => <article key={plan.id}><h3>{plan.label}</h3><p className="sponsor-plans__price">{plan.price}<span> {plan.per}</span></p><p>{plan.line}</p><DonateLink className="btn btn--primary">{plan.id === 'one' ? 'Sponsor a child' : plan.id === 'meals' ? 'Give for meals' : 'Give once'}</DonateLink></article>)}</div>
        </div>
      </section>
      <section className="content-section">
        <div className="wrap"><div className="section-intro"><p className="eyebrow">How it works</p><h2>Three simple steps.</h2></div>
          <ol className="steps-grid">{sponsorSteps.map((step, index) => <li key={step.title}><span>{index + 1}</span><h3>{step.title}</h3><p>{step.line}</p></li>)}</ol>
          <ul className="sponsor-trust">{trustItems.map((item) => <li key={item.title}><Icon name={item.icon} /><strong>{item.title}</strong><span>{item.line}</span></li>)}</ul>
        </div>
      </section>
      <FaqSection id="sponsor-faq" label="Questions" title="Sponsorship questions" items={faqs} />
      <ClosingBand title="Help a child feel at home." call />
    </>
  );
}
