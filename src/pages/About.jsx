import Seo from '../components/Seo.jsx';
import {
  AboutStory,
  ClosingBand,
  ContactCard,
  DailyLifeSection,
  MissionVision,
  PageHero,
  RegisteredCharity,
  SecuritySection,
  ValuesSection,
} from '../components/ContentSections.jsx';
import '../styles/site-refresh.css';

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <PageHero
        welcome
        eyebrow="About us"
        title="About Hibatullah Orphanage"
        lead={`A fully residential home for orphaned children in Cumilla, Bangladesh.`}
        image="hands"
        imageAlt="A caregiver holding a child's hand"
      />
      <AboutStory />
      <MissionVision />
      <ValuesSection />
      <DailyLifeSection />
      <SecuritySection />
      <RegisteredCharity />
      <ContactCard />
      <ClosingBand />
    </>
  );
}
