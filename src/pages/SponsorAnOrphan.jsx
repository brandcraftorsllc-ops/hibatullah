import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import DonateLink from '../components/DonateLink.jsx';
import Icon from '../components/Icon.jsx';
import {
  ClosingBand,
  PageHero,
  SponsorCovers,
  SponsorHadith,
  SponsorPlans,
  StepsSection,
  TrustRow,
} from '../components/ContentSections.jsx';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../config.js';
import { faqs, sponsorSteps, sponsorTrust, updatesTrustItem } from '../data/site.js';
import '../styles/site-refresh.css';

export default function SponsorAnOrphan() {
  const trustItems = SHOW_CONFIRMED_OPTIONAL_GIVING ? [...sponsorTrust, updatesTrustItem] : sponsorTrust;

  return (
    <>
      <Seo path="/sponsor-an-orphan" />
      <PageHero
        welcome
        eyebrow="Monthly sponsorship"
        title={
          <>
            Sponsor a child for <em>$30 a month</em>.
          </>
        }
        lead={`A fully residential home in Cumilla, Bangladesh where children live, learn and are cared for.`}
        image="meal"
        imageAlt="A teacher guiding students through a lesson at Hibatullah"
      >
        <DonateLink className="btn btn--primary">
          <Icon name="heart" />
          Start Sponsoring
        </DonateLink>
      </PageHero>
      <SponsorHadith />
      <SponsorCovers />
      <SponsorPlans />
      <StepsSection
        eyebrow="How it works"
        title={
          <>
            Three <em>simple</em> steps.
          </>
        }
        steps={sponsorSteps}
      >
        <TrustRow items={trustItems} />
      </StepsSection>
      <FaqSection
        id="sponsor-faq"
        label="Questions"
        title={
          <>
            Sponsorship <em>questions</em>
          </>
        }
        items={faqs}
      />
      <ClosingBand
        title={
          <>
            Help a child feel <em>at home</em>.
          </>
        }
        call
      />
    </>
  );
}
