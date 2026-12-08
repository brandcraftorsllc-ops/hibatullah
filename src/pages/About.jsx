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
        title={
          <>
            About <em>Hibatullah Orphanage</em>
          </>
        }
        lead={`A fully residential home for orphaned children in Cumilla, Bangladesh.`}
        image="hands"
        imageAlt="A teacher at the blackboard with students in class"
      />
      <AboutStory />
      <MissionVision />
      <ValuesSection />
      <DailyLifeSection />
      <SecuritySection />
      <RegisteredCharity className="sec--pale" />
      <ContactCard />
      <ClosingBand />
    </>
  );
}
