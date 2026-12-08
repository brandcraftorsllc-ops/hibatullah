import Seo from '../components/Seo.jsx';
import { ClosingBand, ContactCard, GetInvolved, PageHero } from '../components/ContentSections.jsx';
import { site } from '../data/site.js';
import '../styles/site-refresh.css';

export default function Contact() {
  return (
    <>
      <Seo path="/contact" />
      <PageHero
        eyebrow="Contact"
        title={
          <>
            We would love to <em>hear from you</em>.
          </>
        }
        lead={`Questions about the orphanage or how to give? Reach ${site.contactName} directly.`}
        image="class2"
        imageAlt="Students focused on books while a teacher watches"
      />
      <GetInvolved />
      <ContactCard />
      <ClosingBand
        title={
          <>
            Ready to help a <em>child</em>?
          </>
        }
        call
      />
    </>
  );
}
