import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import Hero from '../sections/home/Hero.jsx';
import QuickGive from '../components/QuickGive.jsx';
import {
  AboutStory,
  ClosingBand,
  EducationSection,
  GetInvolved,
  GivingSteps,
  LifeGallery,
  MealsSection,
  NumbersStrip,
  ProgressStrip,
  RegisteredCharity,
  ResidentialSection,
  SecuritySection,
  SpecialProject,
  WaysToGiveSection,
  Voices,
  VideoGallery,
} from '../components/ContentSections.jsx';
import { faqs } from '../data/site.js';
import '../styles/site-refresh.css';

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <QuickGive />
      <NumbersStrip />
      <ResidentialSection />
      <SpecialProject />
      <VideoGallery />
      <ProgressStrip />
      <EducationSection />
      <MealsSection />
      <SecuritySection />
      <WaysToGiveSection />
      <GivingSteps />
      <RegisteredCharity />
      <LifeGallery />
      <Voices />
      <GetInvolved />
      <FaqSection items={faqs} />
      <ClosingBand />
    </>
  );
}
