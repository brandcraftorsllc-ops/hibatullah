import Seo from '../components/Seo.jsx';
import {
  ClosingBand,
  EducationSection,
  PageHero,
  ProgressStrip,
  ReminderCard,
} from '../components/ContentSections.jsx';
import { reminderOfTheWeek } from '../data/site.js';
import '../styles/site-refresh.css';

export default function Education() {
  return (
    <>
      <Seo path="/education" />
      <PageHero
        eyebrow="Education"
        title={
          <>
            Building leaders for both <em>Deen and Dunya</em>.
          </>
        }
        lead="Qur’an memorization, Islamic Tarbiyah, and modern academics — so every child can succeed in both worlds."
        image="quran"
        imageAlt="Children reading the Quran on wooden book stands"
      />
      <EducationSection />
      <ProgressStrip className="sec--pale" />
      <ReminderCard reminder={reminderOfTheWeek} />
      <ClosingBand
        title={
          <>
            Help a child keep <em>learning</em>.
          </>
        }
      />
    </>
  );
}
