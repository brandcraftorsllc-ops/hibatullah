import { NavLink, useParams } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import AppLink from '../components/AppLink.jsx';
import Icon from '../components/Icon.jsx';
import MediaSlot from '../components/MediaSlot.jsx';
import { ClosingBand, PageHero } from '../components/ContentSections.jsx';
import { TeachersSection } from '../components/SharedSections.jsx';
import { programs } from '../data/programs.js';
import NotFound from './NotFound.jsx';
import '../styles/site-refresh.css';

/** Details page for one program: /education/<slug>. Content lives in src/data/programs.js. */
export default function EducationProgram() {
  const { slug } = useParams();
  const program = programs.find((item) => item.slug === slug);
  if (!program) return <NotFound />;

  return (
    <>
      <Seo path={`/education/${slug}`} />
      <nav className="program-nav" aria-label="Education programs">
        <div className="wrap program-nav__row">
          <NavLink to="/education" end>All programs</NavLink>
          {programs.map((item) => (
            <NavLink key={item.slug} to={`/education/${item.slug}`}>{item.name}</NavLink>
          ))}
        </div>
      </nav>
      <PageHero key={slug} eyebrow="Madrasa & education" title={program.name} lead={program.intro} image={program.image} imageAlt={program.alt}>
        <AppLink to="/sponsor-an-orphan" className="btn btn--primary">
          <Icon name="heart" />
          Sponsor a student
        </AppLink>
      </PageHero>
      <section className="sec sec--white">
        <div className={`wrap${program.videos.length === 1 ? ' program-detail' : ''}`}>
          <div>
            <h2 className="sh__title">What students learn</h2>
            <ul className="program-learn">
              {program.learn.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {program.videos.length > 0 && (
            <ul className={`program-videos${program.videos.length > 1 ? ' program-videos--pair' : ''}`}>
              {program.videos.map((item) => (
                <li key={`${slug}-${item.video}`}>
                  <MediaSlot image={item.poster} video={item.video} title={item.title} sizes="(min-width: 900px) 50vw, 92vw" />
                  <p>{item.title}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <TeachersSection className="sec--pale" />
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
