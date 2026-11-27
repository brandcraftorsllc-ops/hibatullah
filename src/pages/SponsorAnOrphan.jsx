import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import Quote from '../components/Quote.jsx';
import FaqSection from '../components/FaqSection.jsx';
import {
  GiveToday,
  HowItWorks,
  SponsorForm,
  SponsorHero,
  SponsorshipOptions,
  WhatItCovers,
} from '../sections/sponsor/SponsorSections.jsx';
import { quotes, sponsorFaqs } from '../data/site.js';
import '../styles/inner-pages.css';

export default function SponsorAnOrphan() {
  const [tier, setTier] = useState('one');

  const choose = (id) => {
    setTier(id);
    document.getElementById('sponsor-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo path="/sponsor-an-orphan" />
      <SponsorHero />
      <section className="bg-cream sp-hadith">
        <div className="wrap wrap--3xl">
          <Quote text={quotes.sponsor.text} note={quotes.sponsor.note} source={quotes.sponsor.source} tone="dark" />
        </div>
      </section>
      <WhatItCovers />
      <SponsorshipOptions selected={tier} onSelect={choose} />
      <HowItWorks />
      <SponsorForm key={tier} tier={tier} />
      <FaqSection id="sponsor-faq" label="Sponsorship questions" title="Sponsorship questions" items={sponsorFaqs} className="bg-cream" />
      <GiveToday />
    </>
  );
}
