import Seo from '../components/Seo.jsx';
import {
  ClosingBand,
  PageHero,
  ReminderCard,
} from '../components/ContentSections.jsx';
import StudentProgress from '../components/StudentProgress.jsx';
import { EducationPrograms, TeachersSection } from '../components/SharedSections.jsx';
import { reminderOfTheWeek } from '../data/site.js';
import '../styles/site-refresh.css';

export default function Education() {
  return (
    <>
      <Seo path="/education" />
      <PageHero
        eyebrow="Our madrasa"
        title={
          <>
            Building leaders for both <em>Deen and Dunya</em>.
          </>
        }
        lead="Qur’an memorization, Islamic Tarbiyah, and modern academics — so every child can succeed in both worlds."
        image="quran"
        imageAlt="Children reading the Quran on wooden book stands"
      />
      <EducationPrograms className="sec--white" />
      <TeachersSection className="sec--pale" />
      <StudentProgress />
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
