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
        eyebrow="About us"
        title={
          <>
            About <em>Hibatullah</em>
          </>
        }
        lead="Caring for orphaned and destitute children in rural Bangladesh — with Qur’an, Tarbiyah and modern education."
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
