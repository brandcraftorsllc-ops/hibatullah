import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import Hero from '../sections/home/Hero.jsx';
import QuickGive from '../components/QuickGive.jsx';
import StudentProgress from '../components/StudentProgress.jsx';
import { BenefitsSection, EducationPrograms, SupportInAction } from '../components/SharedSections.jsx';
import {
  ClosingBand,
  GetInvolved,
  GivingSteps,
  MealsSection,
  NumbersStrip,
  RegisteredCharity,
  ResidentialSection,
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
      <EducationPrograms showAllLink />
      <BenefitsSection />
      <SupportInAction className="sec--pale" />
      <ResidentialSection />
      <MealsSection />
      <SpecialProject />
      <VideoGallery />
      <StudentProgress />
      <WaysToGiveSection />
      <GivingSteps />
      <RegisteredCharity />
      <Voices />
      <GetInvolved />
      <FaqSection items={faqs} />
      <ClosingBand />
    </>
  );
}
