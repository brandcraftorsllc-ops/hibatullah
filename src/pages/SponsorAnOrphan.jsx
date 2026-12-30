import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import Icon from '../components/Icon.jsx';
import {
  ClosingBand,
  SponsorHadith,
  StepsSection,
  TrustRow,
} from '../components/ContentSections.jsx';
import { BenefitsSection } from '../components/SharedSections.jsx';
import { SponsorButton, SponsorHero, SponsorPackages } from '../sections/sponsor/SponsorSections.jsx';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../config.js';
import { faqs, sponsorSteps, sponsorTrust, updatesTrustItem } from '../data/site.js';
import '../styles/site-refresh.css';

export default function SponsorAnOrphan() {
  const trustItems = SHOW_CONFIRMED_OPTIONAL_GIVING ? [...sponsorTrust, updatesTrustItem] : sponsorTrust;

  return (
    <div className="sponsor-page">
      <Seo path="/sponsor-an-orphan" />
      <SponsorHero />
      <SponsorPackages />
      <BenefitsSection className="sec--pale" />
      <SponsorHadith />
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
        action={
          <SponsorButton className="btn btn--light">
            <Icon name="heart" />
            Sponsor a Child
          </SponsorButton>
        }
      />
    </div>
  );
}
