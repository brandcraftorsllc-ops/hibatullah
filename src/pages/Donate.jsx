import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import DonateLink from '../components/DonateLink.jsx';
import Icon from '../components/Icon.jsx';
import {
  ClosingBand,
  GivingSteps,
  PageHero,
  RegisteredCharity,
  SpecialProject,
  WaysToGiveSection,
} from '../components/ContentSections.jsx';
import FaqSection from '../components/FaqSection.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { facts, faqs } from '../data/site.js';
import '../styles/site-refresh.css';

export default function Donate() {
  const toast = useToast();
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    const status = params.get('thanks') ? 'thanks' : params.get('canceled') ? 'canceled' : null;
    if (!status) return;
    if (status === 'thanks') {
      toast?.success?.('JazakAllah khair — your gift was received. Stripe will email a receipt.');
    } else {
      toast?.error?.('Checkout was canceled. You can try again whenever you are ready.');
    }
    setParams({}, { replace: true });
  }, [params, setParams, toast]);

  return (
    <>
      <Seo path="/donate" />
      <PageHero
        eyebrow="Donate"
        title={
          <>
            Be the reason a child <em>smiles</em> today.
          </>
        }
        lead={`Give an orphan faith, education, dignity and a future. $${facts.sponsorMonthly} a month sponsors one child.`}
        image="meal"
        imageAlt="A teacher guiding students through a lesson at Hibatullah"
      >
        <DonateLink className="btn btn--primary">
          <Icon name="heart" />
          Donate Now
        </DonateLink>
      </PageHero>
      <SpecialProject />
      <WaysToGiveSection />
      <GivingSteps />
      <RegisteredCharity className="sec--pale" />
      <FaqSection items={faqs} />
      <ClosingBand
        title={
          <>
            Give for the sake of <em>Allah</em>.
          </>
        }
      />
    </>
  );
}
