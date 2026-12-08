import Seo from '../components/Seo.jsx';
import { ClosingBand, FounderLetter, PageHero } from '../components/ContentSections.jsx';
import '../styles/site-refresh.css';

export default function FoundersMessage() {
  return (
    <>
      <Seo path="/founders-message" />
      <PageHero
        eyebrow="Founder’s message"
        title={
          <>
            A gift from <em>Allah</em>.
          </>
        }
        lead="Why Hibatullah was founded — and an invitation to join this mission of care, faith and education."
        image="hands"
        imageAlt="A teacher at the blackboard with students in class"
      />
      <FounderLetter />
      <ClosingBand
        title={
          <>
            Stand with a child <em>today</em>.
          </>
        }
      />
    </>
  );
}
