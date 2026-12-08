import Seo from '../components/Seo.jsx';
import {
  ClosingBand,
  PageHero,
  RegisteredCharity,
  SecuritySection,
  TrustPoints,
} from '../components/ContentSections.jsx';
import '../styles/site-refresh.css';

export default function Trust() {
  return (
    <>
      <Seo path="/trust" />
      <PageHero
        eyebrow="Trust & accountability"
        title={
          <>
            Give with <em>confidence</em>.
          </>
        }
        lead="A registered 501(c)(3) U.S. charity caring for orphaned children in Bangladesh — with transparent stewardship."
        image="dorm"
        imageAlt="Students learning together in the classroom at Hibatullah"
      />
      <TrustPoints />
      <RegisteredCharity className="sec--pale" />
      <SecuritySection />
      <ClosingBand
        title={
          <>
            Your gift reaches the <em>children</em>.
          </>
        }
      />
    </>
  );
}
