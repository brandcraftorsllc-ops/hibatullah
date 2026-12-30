import Seo from '../components/Seo.jsx';
import { ChildrenLife, ClosingBand, PageHero, LifeGallery, ReminderCard, VideoGallery } from '../components/ContentSections.jsx';
import StudentProgress from '../components/StudentProgress.jsx';
import { reminderOfTheWeek } from '../data/site.js';
import '../styles/site-refresh.css';

export default function OurChildren() {
  return (
    <>
      <Seo path="/our-children" />
      <PageHero
        eyebrow="Our children"
        title={
          <>
            Meet the <em>children</em> of Hibatullah.
          </>
        }
        lead="70+ orphaned and destitute children, ages 5 to 16, live and learn together in Fenua, Barura, Cumilla."
        image="hero"
        imageAlt="Students seated together during class at Hibatullah Orphanage"
      />
      <VideoGallery intro="Everyday moments from the classrooms and home — filmed with the children." />
      <ChildrenLife />
      <LifeGallery />
      <StudentProgress />
      <ReminderCard reminder={reminderOfTheWeek} />
      <ClosingBand />
    </>
  );
}
