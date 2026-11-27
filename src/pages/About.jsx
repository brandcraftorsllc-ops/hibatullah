import Seo from '../components/Seo.jsx';
import {
  AboutStory,
  ClosingBand,
  ContactCard,
  DailyLifeSection,
  FounderMessage,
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
        eyebrow="About us"
        title="About Hibatullah Orphanage"
        lead={`A fully residential home for orphaned children in Cumilla, Bangladesh.`}
        image="hero"
      />
      <AboutStory />
      <FounderMessage />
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
