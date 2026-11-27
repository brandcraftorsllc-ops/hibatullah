import Seo from '../components/Seo.jsx';
import { ChildrenLife, ClosingBand, PageHero, ProgressStrip, ReminderCard, VideoGallery } from '../components/ContentSections.jsx';
import { reminderOfTheWeek } from '../data/site.js';
import '../styles/site-refresh.css';

export default function OurChildren() {
  return (
    <>
      <Seo path="/our-children" />
      <PageHero
        eyebrow="Our children"
        title="Meet the children of Hibatullah."
        lead="70 resident orphaned children, ages 5 to 16, live and learn together in Cumilla, Bangladesh."
        image="football"
      />
      <VideoGallery intro="A look at learning and daily life at Hibatullah Orphanage." />
      <ChildrenLife />
      <ProgressStrip />
      <ReminderCard reminder={reminderOfTheWeek} />
      <ClosingBand />
    </>
  );
}
