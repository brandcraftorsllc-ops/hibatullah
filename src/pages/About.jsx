import Seo from '../components/Seo.jsx';
import {
  AboutStory,
  ClosingBand,
  ContactCard,
  MissionVision,
  PageHero,
  RegisteredCharity,
  SecuritySection,
  ValuesSection,
} from '../components/ContentSections.jsx';
import { BenefitsSection, EducationPrograms } from '../components/SharedSections.jsx';
import '../styles/site-refresh.css';

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHero
        eyebrow="About us"
        title={
          <>
            About <em>Hibatullah</em>
          </>
        }
        lead="For 70 orphaned and vulnerable children in Bangladesh, Hibatullah is the family they lost, the home they deserve, and the foundation for a brighter future."
        image="hands"
        imageAlt="A teacher at the blackboard with students in class"
      />
      <AboutStory />
      <MissionVision />
      <ValuesSection />
      <EducationPrograms showAllLink />
      <BenefitsSection />
      <SecuritySection />
      <RegisteredCharity className="sec--pale" />
      <ContactCard />
      <ClosingBand />
    </>
  );
}
