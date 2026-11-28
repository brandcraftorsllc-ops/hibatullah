import Seo from '../components/Seo.jsx';
import { ChildrenLife, ClosingBand, PageHero, ProgressStrip, ReminderCard, VideoGallery } from '../components/ContentSections.jsx';
import { reminderOfTheWeek } from '../data/site.js';
import '../styles/site-refresh.css';

export default function OurChildren() {
  return (
    <>
      <Seo path="/our-children" />
      <PageHero
        welcome
        eyebrow="Our children"
        title={
          <>
            Meet the <em>children</em> of Hibatullah.
          </>
        }
        lead="70 resident orphaned children, ages 5 to 16, live and learn together in Cumilla, Bangladesh."
        image="hero"
        imageAlt="Children walking together toward school"
      />
      <VideoGallery intro="A look at everyday life in the orphanage. Videos will appear here when the client provides consent-cleared footage." />
      <ChildrenLife />
      <ProgressStrip className="sec--pale" />
      <ReminderCard reminder={reminderOfTheWeek} />
      <ClosingBand />
    </>
  );
}
