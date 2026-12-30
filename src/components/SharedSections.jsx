import AppLink from './AppLink.jsx';
import Icon from './Icon.jsx';
import Img from './Img.jsx';
import MediaSlot from './MediaSlot.jsx';
import { SectionHead } from './ContentSections.jsx';
import { benefits, facts, supportStories } from '../data/site.js';
import { programs, teachingPoints } from '../data/programs.js';

const CARD_SIZES = '(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw';

/** The seven sponsorship benefits. Same cards on Home, About and Sponsor a Child. */
export function BenefitsSection({ className = 'sec--white' }) {
  return (
    <section id="benefits" className={`sec ${className} section--anchor`}>
      <div className="wrap">
        <SectionHead
          eyebrow="Sponsorship benefits"
          title={
            <>
              What your gift does for <em>a child</em>
            </>
          }
          intro={`${facts.children}+ orphaned and destitute children live and study at Hibatullah. Monthly sponsors pay for their home, food, teachers and care, so each child can grow up safe and keep learning.`}
        />
        <ul className="card-grid card-grid--4">
          {benefits.map((item) => (
            <li key={item.title}>
              <AppLink to={item.to} hash={item.hash} className="link-card">
                <MediaSlot image={item.image} alt={item.alt} icon={item.icon} sizes={CARD_SIZES} />
                <h3 className="link-card__title">{item.title}</h3>
                <p className="link-card__line">{item.line}</p>
              </AppLink>
            </li>
          ))}
          <li>
            <AppLink to="/our-children" className="link-card link-card--photo">
              <Img name="independence" alt="Students and teachers waving flags on Independence Day" className="img--fill" sizes={CARD_SIZES} />
              <span className="link-card__title">
                See the children’s daily life
                <Icon name="arrowRight" />
              </span>
            </AppLink>
          </li>
        </ul>
      </div>
    </section>
  );
}

/** Photos and videos of gifts at work. Add entries to `supportStories` to extend it. */
export function SupportInAction({ className = 'sec--white' }) {
  return (
    <section id="support-in-action" className={`sec ${className} section--anchor`}>
      <div className="wrap">
        <SectionHead
          eyebrow="Your donations at work"
          title={
            <>
              Support in <em>Action</em>
            </>
          }
          intro="Meals, lessons, a place to sleep and everyday care, made possible by donors."
        />
        <ul className="card-grid card-grid--3">
          {supportStories.map((story) => (
            <li key={story.id} id={`support-${story.id}`} className="section--anchor">
              <MediaSlot {...story} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" />
              <p className="story__category">{story.category}</p>
              <h3 className="link-card__title story__title">{story.title}</h3>
              <p className="link-card__line">{story.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Six clickable programs. Same cards on Home and Education. */
export function EducationPrograms({ className = 'sec--pale', showAllLink = false }) {
  return (
    <section id="education" className={`sec ${className} section--anchor`}>
      <div className="wrap">
        <SectionHead
          eyebrow="Madrasa & education"
          title={
            <>
              Six programs, for <em>Deen and Dunya</em>
            </>
          }
          intro="Every child studies the Qur’an and school subjects together. Choose a program to see its classes."
        />
        <ul className="card-grid card-grid--3">
          {programs.map((program) => (
            <li key={program.slug}>
              <AppLink to={`/education/${program.slug}`} className="link-card">
                <MediaSlot image={program.image} alt={program.alt} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw" />
                <h3 className="link-card__title">
                  {program.name}
                  <Icon name="arrowRight" />
                </h3>
                <p className="link-card__line">{program.line}</p>
              </AppLink>
            </li>
          ))}
        </ul>
        {showAllLink && (
          <p className="section-cta">
            <AppLink to="/education" className="btn btn--primary">
              Explore our madrasa
              <Icon name="arrowRight" />
            </AppLink>
          </p>
        )}
      </div>
    </section>
  );
}

export function TeachersSection({ className = 'sec--white' }) {
  return (
    <section id="teachers" className={`sec ${className} section--anchor`}>
      <div className="wrap teachers">
        <MediaSlot image="meal" alt="A teacher listening to a student at his desk" sizes="(min-width: 900px) 44vw, 92vw" />
        <div>
          <SectionHead
            align="start"
            eyebrow="Teachers and environment"
            title={
              <>
                Taught with <em>care</em>
              </>
            }
          />
          <ul className="teachers__list">
            {teachingPoints.map((point) => (
              <li key={point.title}>
                <Icon name={point.icon} strokeWidth={1.7} />
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
