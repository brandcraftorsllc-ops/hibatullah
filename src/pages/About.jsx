import Seo from '../components/Seo.jsx';
import ClosingCTA from '../components/ClosingCTA.jsx';
import { AboutContact, AboutHero, DailyLife, OurStory, OurValues } from '../sections/about/AboutSections.jsx';
import '../styles/inner-pages.css';

export default function About() {
  return (
    <>
      <Seo path="/about" />
      <AboutHero />
      <OurStory />
      <OurValues />
      <DailyLife />
      <AboutContact />
      <ClosingCTA />
    </>
  );
}
