import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import Hero from '../sections/home/Hero.jsx';
import QuickGive from '../components/QuickGive.jsx';
import {
  AboutStory,
  ClosingBand,
  EducationSection,
  FindUs,
  GetInvolved,
  GivingSteps,
  LifeGallery,
  MealsSection,
  NumbersStrip,
  ProgressStrip,
  ReminderCard,
  RegisteredCharity,
  ResidentialSection,
  SecuritySection,
  WaysToGiveSection,
  Voices,
  VideoGallery,
} from '../components/ContentSections.jsx';
import { faqs, reminderOfTheWeek } from '../data/site.js';
import '../styles/site-refresh.css';

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <QuickGive />
      <NumbersStrip />
      <ResidentialSection />
      <VideoGallery />
      <ProgressStrip />
      <EducationSection />
      <MealsSection />
      <SecuritySection />
      <ReminderCard reminder={reminderOfTheWeek} />
      <WaysToGiveSection />
      <GivingSteps />
      <RegisteredCharity />
      <LifeGallery />
      <Voices />
      <GetInvolved />
      <FindUs />
      <FaqSection items={faqs} />
      <ClosingBand />
    </>
  );
}
