import Seo from '../components/Seo.jsx';
import FaqSection from '../components/FaqSection.jsx';
import ClosingCTA from '../components/ClosingCTA.jsx';
import Hero from '../sections/home/Hero.jsx';
import Mission from '../sections/home/Mission.jsx';
import SponsorBand from '../sections/home/SponsorBand.jsx';
import WaysToGive from '../sections/home/WaysToGive.jsx';
import Impact from '../sections/home/Impact.jsx';
import Testimonials from '../sections/home/Testimonials.jsx';
import Gallery from '../sections/home/Gallery.jsx';
import Volunteer from '../sections/home/Volunteer.jsx';
import { homeFaqs } from '../data/site.js';
import '../styles/home.css';

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <Mission />
      <SponsorBand />
      <WaysToGive />
      <Impact />
      <Testimonials />
      <Gallery />
      <Volunteer />
      <FaqSection items={homeFaqs} />
      <ClosingCTA />
    </>
  );
}
