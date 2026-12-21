import { useEffect, useRef, useState } from 'react';
import { SHOW_CONFIRMED_OPTIONAL_GIVING } from '../config.js';
import {
  charityFacts,
  educationDivisions,
  facts,
  founderMessage,
  founderNote,
  gallery,
  giveOptions,
  givingSteps,
  meals,
  missionVision,
  neighborVoices,
  numbers,
  residentialLife,
  residentialPoints,
  securityItems,
  site,
  specialProject,
  sponsorCovers,
  sponsorHadith,
  sponsorPlans,
  story,
  studentProgress,
  studentVoices,
  trustPoints,
  values,
} from '../data/site.js';
import DonateLink from './DonateLink.jsx';
import Icon from './Icon.jsx';
import Img from './Img.jsx';
import Pattern from './Pattern.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import ShareLinks from './ShareLinks.jsx';
import VideoGallery from './VideoGallery.jsx';
import useFormGuard from '../hooks/useFormGuard.jsx';
import { EMAIL_RE, submitForm } from '../utils/forms.js';
import '../styles/education.css';
import '../styles/life-gallery.css';
import '../styles/sections.css';

/* ------------------------------------------------------------------
   Shared building blocks (design system for all redesigned sections)
   ------------------------------------------------------------------ */

/**
 * Section heading in the approved style: eyebrow between rules, serif title
 * (put the accent word(s) in <em>), optional intro. align: "center" | "start".
 */
export function SectionHead({ eyebrow, title, intro, id, align = 'center', light = false, as: Heading = 'h2', className = '' }) {
  return (
    <ScrollReveal as="header" className={`sh sh--${align}${light ? ' sh--light' : ''} ${className}`}>
      {eyebrow && <p className="sh__eyebrow">{eyebrow}</p>}
      <Heading id={id} className="sh__title">
        {title}
      </Heading>
      {intro && <p className="sh__intro">{intro}</p>}
    </ScrollReveal>
  );
}

/** Puts the last word of a data-driven title in the blue italic accent. */
function accentLast(text) {
  const words = String(text).trim().split(' ');
  const last = words.pop();
  return (
    <>
      {words.join(' ')} <em>{last}</em>
    </>
  );
}

/** Numbered steps on a connecting line (home "How giving works", sponsor "How it works"). */
export function StepsSection({ eyebrow, title, steps, children, className = 'sec--white' }) {
  return (
    <section className={`sec ${className}`}>
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} />
        <ol className="steps">
          {steps.map((step, index) => (
            <ScrollReveal as="li" key={step.title} delay={index * 90} className="step">
              <span className="step__num" aria-hidden="true">{index + 1}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__line">{step.line}</p>
            </ScrollReveal>
          ))}
        </ol>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Home
   ------------------------------------------------------------------ */

export function NumbersStrip() {
  const icons = ['users', 'graduation', 'utensils', 'heart'];
  const stats = numbers.map((stat, index) => ({
    ...stat,
    icon: icons[index] || 'sparkles',
  }));
  return (
    <section id="impact" className="impact" aria-labelledby="impact-title">
      <div className="impact__hearts" aria-hidden="true">
        <Icon name="heart" className="impact__heart impact__heart--tl" />
        <Icon name="heart" className="impact__heart impact__heart--tr" />
        <Icon name="heart" className="impact__heart impact__heart--bl" />
        <Icon name="heart" className="impact__heart impact__heart--br" />
      </div>
      <div className="wrap">
        <header className="impact__head">
          <div className="impact__title-row">
            <span className="impact__rule" aria-hidden="true" />
            <h2 id="impact-title" className="impact__title">
              Your Support In Action
            </h2>
            <span className="impact__rule" aria-hidden="true" />
          </div>
          <p className="impact__intro">Making A Real Difference In The Lives Of Our Children</p>
        </header>
        <ul className="impact__grid">
          {stats.map((stat, index) => (
            <ScrollReveal
              as="li"
              key={stat.label}
              delay={index * 70}
              className={`impact__item${index % 2 === 0 ? ' impact__item--soft' : ' impact__item--plain'}`}
            >
              <span className="impact__icon" aria-hidden="true">
                <Icon name={stat.icon} strokeWidth={1.65} />
              </span>
              <strong className="impact__value">{stat.value}</strong>
              <span className="impact__label">{stat.label}</span>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ResidentialSection() {
  const { lat, lng, zoom } = site.map;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.012}%2C${lat - 0.008}%2C${lng + 0.012}%2C${lat + 0.008}&layer=mapnik&marker=${lat}%2C${lng}`;
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${zoom}/${lat}/${lng}`;
  const [mapOpen, setMapOpen] = useState(false);
  const pinRef = useRef(null);
  const backRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (!mapOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMapOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mapOpen]);

  useEffect(() => {
    if (mapOpen) {
      wasOpen.current = true;
      backRef.current?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      pinRef.current?.focus({ preventScroll: true });
    }
  }, [mapOpen]);

  return (
    <section className="reside" aria-labelledby="reside-title">
      <div className="wrap reside__wrap">
        <div className="reside__grid">
          <div className="reside__media">
            <figure className={`reside__photo${mapOpen ? ' is-map' : ''}`}>
              {mapOpen ? (
                <div className="reside__map" id="reside-map">
                  <button
                    ref={backRef}
                    type="button"
                    className="reside__back"
                    onClick={() => setMapOpen(false)}
                  >
                    <Icon name="chevronLeft" className="i-4" />
                    Back to building
                  </button>
                  <iframe
                    className="reside__map-frame"
                    title={`Map of ${site.location}`}
                    src={mapSrc}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <a className="reside__map-link" href={mapLink} target="_blank" rel="noopener noreferrer">
                    <Icon name="mapPin" className="i-4" />
                    Open live map — {site.location}
                  </a>
                </div>
              ) : (
                <>
                  <Img
                    name="construction"
                    alt="Hibatullah Markazul Ulum Islamia Madrasa and Orphanage building in Cumilla"
                    className="img--fill"
                    sizes="(min-width: 900px) 46vw, 100vw"
                  />
                  <button
                    ref={pinRef}
                    type="button"
                    className="reside__pin"
                    onClick={() => setMapOpen(true)}
                    aria-expanded={mapOpen}
                    aria-controls="reside-map"
                    aria-label={`Open map of ${site.fullName}`}
                  >
                    <span className="reside__pin-pulse" aria-hidden="true" />
                    <Icon name="mapPin" />
                    <span className="reside__pin-label">Map</span>
                  </button>
                </>
              )}
            </figure>
            <p className="reside__caption">
              <Icon name="mapPin" className="i-4" />
              {site.locationShort}
            </p>
          </div>
          <div className="reside__body">
            <p className="reside__eyebrow">A fully residential home</p>
            <h2 id="reside-title" className="reside__title">
              A place to live, learn and <em>grow together</em>.
            </h2>
            <p className="reside__intro">
              Orphaned and destitute children find a home, meals, Qur’an and modern education — under one roof.
            </p>
            <ul className="reside__list">
              {residentialPoints.map((point) => (
                <li key={point.title} className="reside__item">
                  <span className="reside__icon" aria-hidden="true">
                    <Icon name={point.icon} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="reside__item-title">{point.title}</h3>
                    <p className="reside__item-line">{point.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectTicker({ items }) {
  if (!items?.length) return null;
  const renderList = (hidden = false) => (
    <ul className="project-ticker__list" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={`${hidden ? 'dup-' : ''}${item}`} className="project-ticker__item">
          <span className="project-ticker__star" aria-hidden="true">
            ✦
          </span>
          <span className="project-ticker__text">{item}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="project-ticker" role="region" aria-label="Current project priorities">
      <div className="project-ticker__track">
        {renderList()}
        {renderList(true)}
      </div>
    </div>
  );
}

/** Featured special project (e.g. third-floor extension). Hidden when inactive. */
export function SpecialProject({ className = '' }) {
  if (!specialProject.active) return null;

  return (
    <section id="project" className={`project section--anchor ${className}`.trim()} aria-labelledby="project-title">
      <ProjectTicker items={specialProject.ticker} />
      <div className="wrap project__grid">
        <ScrollReveal className="project__media">
          <figure className="project__photo">
            <Img
              name={specialProject.image}
              alt={specialProject.imageAlt}
              className="img--fill"
              sizes="(min-width: 900px) 44vw, 100vw"
            />
          </figure>
        </ScrollReveal>
        <div className="project__body">
          <p className="project__status">{specialProject.badge}</p>
          <p className="project__eyebrow">{specialProject.eyebrow}</p>
          <h2 id="project-title" className="project__title">
            {specialProject.title} <em>{specialProject.titleAccent}</em>
          </h2>
          <p className="project__lead">{specialProject.lead}</p>
          <p className="project__copy">{specialProject.body}</p>
          <ul className="project__needs">
            {specialProject.needs.map((need, index) => (
              <ScrollReveal as="li" key={need.title} delay={index * 70} className="project__need">
                <span className="project__need-icon" aria-hidden="true">
                  <Icon name={need.icon} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="project__need-title">{need.title}</h3>
                  <p className="project__need-line">{need.line}</p>
                </div>
              </ScrollReveal>
            ))}
          </ul>
          <ScrollReveal className="project__actions">
            <DonateLink className="btn btn--primary" note={specialProject.donationNote || ''}>
              <Icon name="heart" />
              {specialProject.cta}
            </DonateLink>
            <p className="project__note">{specialProject.note}</p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function ProgressStrip({ className = 'sec--white' }) {
  return (
    <section className={`sec sec--compact ${className}`} aria-labelledby="progress-title">
      <div className="wrap">
        <ScrollReveal className="progress">
          <span className="progress__icon" aria-hidden="true">
            <Icon name="bookOpenCheck" strokeWidth={1.6} />
          </span>
          <div className="progress__head">
            <p className="sh__eyebrow sh__eyebrow--plain">Learning and growth</p>
            <h2 id="progress-title" className="progress__title">
              {accentLast(studentProgress.title)}
            </h2>
          </div>
          <div className="progress__body">
            <p>{studentProgress.intro}</p>
            {studentProgress.updates.length > 0 && (
              <ul className="progress__updates">
                {studentProgress.updates.map((update) => (
                  <li key={update.period || update.text}>
                    {update.period && <strong>{update.period}: </strong>}
                    {update.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/** Education: five divisions shown as numbered pillar cards. */
export function EducationSection() {
  return (
    <section id="education" className="edu section--anchor" aria-labelledby="edu-title">
      <Pattern className="bg-layer bg-layer--back edu__pattern" opacity={0.18} variant="lattice" />
      <div className="wrap">
        <header className="edu__head">
          <p className="edu__eyebrow">Education</p>
          <h2 id="edu-title" className="edu__title">
            Five divisions. One path of <em>learning</em>.
          </h2>
          <p className="edu__intro">Quran studies and general subjects are part of each child's education.</p>
        </header>
        <ol className="edu__grid">
          {educationDivisions.map((division, index) => (
            <li key={division.name} className="edu-card">
              <span className="edu-card__num" aria-hidden="true">{index + 1}</span>
              <span className="edu-card__icon" aria-hidden="true">
                <Icon name={division.icon} strokeWidth={1.6} />
              </span>
              <h3 className="edu-card__title">{division.name}</h3>
              <p className="edu-card__line">{division.line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function MealsSection() {
  return (
    <section className="sec sec--white">
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="star" />
      <div className="wrap split split--reverse">
        <ScrollReveal className="split__media">
          <figure className="photo-frame photo-frame--tall">
            <Img name="meal" alt="A teacher guiding students through a lesson at Hibatullah" className="img--fill" sizes="(min-width: 900px) 44vw, 100vw" />
          </figure>
        </ScrollReveal>
        <div className="split__body">
          <SectionHead
            align="start"
            eyebrow="Meals"
            title={
              <>
                Three meals, <em>every day</em>.
              </>
            }
          />
          <ol className="meal-list">
            {meals.map((meal, index) => (
              <ScrollReveal as="li" key={meal.name} delay={index * 80} className="meal-row">
                <span className="icon-badge icon-badge--soft" aria-hidden="true">
                  <Icon name={meal.icon} strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="feature__title">{meal.name}</h3>
                  <p className="feature__line">{meal.line}</p>
                </div>
              </ScrollReveal>
            ))}
          </ol>
          <ScrollReveal className="price-note">
            <p>$22 a month covers one child's meals. A single meal is $4.</p>
            <DonateLink className="btn btn--primary">
              <Icon name="heart" />
              Feed a child
            </DonateLink>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export function SecuritySection() {
  return (
    <section className="sec sec--navy">
      <Pattern className="bg-layer bg-layer--back pattern--on-dark" opacity={0.1} variant="star" />
      <div className="wrap">
        <SectionHead
          light
          eyebrow="Care and safety"
          title={
            <>
              Watched over, <em>day and night</em>.
            </>
          }
        />
        <ul className="night-grid">
          {securityItems.map((item, index) => (
            <ScrollReveal as="li" key={item.title} delay={index * 80} className="night-card">
              <span className="night-card__icon" aria-hidden="true">
                <Icon name={item.icon} strokeWidth={1.7} />
              </span>
              <h3 className="night-card__title">{item.title}</h3>
              <p className="night-card__line">{item.line}</p>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WaysToGiveSection() {
  const options = giveOptions.filter((option) => !option.zakatOnly || SHOW_CONFIRMED_OPTIONAL_GIVING);
  return (
    <section id="give" className="sec sec--white section--anchor">
      <div className="wrap">
        <SectionHead
          eyebrow="Ways to give"
          title={
            <>
              Choose how you would like to <em>help</em>.
            </>
          }
          intro="Every gift supports the children living and learning at Hibatullah."
        />
        <ul className="give-grid">
          {options.map((option, index) => (
            <ScrollReveal as="li" key={option.id} delay={index * 90}>
              <article className="give-card">
                <div className="give-card__media">
                  <Img name={option.image} alt={option.alt} className="img--fill" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="give-card__body">
                  <h3 className="give-card__title">{option.title}</h3>
                  <p className="give-card__price">
                    {option.price} <span>{option.per}</span>
                  </p>
                  <p className="give-card__line">{option.line}</p>
                  <DonateLink className="btn btn--primary btn--block">{option.cta}</DonateLink>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GivingSteps() {
  return (
    <StepsSection
      eyebrow="How giving works"
      title={
        <>
          Three <em>simple</em> steps.
        </>
      }
      steps={givingSteps}
      className="sec--pale"
    />
  );
}

export function RegisteredCharity({ className = 'sec--white' }) {
  return (
    <section id="trust" className={`sec ${className} section--anchor`}>
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="lattice" />
      <div className="wrap">
        <ScrollReveal className="trust-panel">
          <div className="trust-panel__intro">
            <span className="trust-panel__seal" aria-hidden="true">
              <Icon name="badgeCheck" strokeWidth={1.6} />
            </span>
            <p className="sh__eyebrow sh__eyebrow--plain">Trust and accountability</p>
            <h2 className="trust-panel__title">
              A <em>registered</em> U.S. charity.
            </h2>
            <p className="trust-panel__text">
              Hibatullah Orphanage is a U.S. {site.status}. Donations are deductible to the extent allowed by law.
            </p>
          </div>
          <dl className="trust-panel__facts">
            {charityFacts.map((fact) => (
              <div key={fact.label} className="trust-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </section>
  );
}

/** Life at Hibatullah: six-photo gallery with captions and the sponsor CTA. */
export function LifeGallery() {
  return (
    <section id="life" className="life" aria-labelledby="life-title">
      <Pattern className="bg-layer bg-layer--back life__pattern" opacity={0.18} variant="star" />
      <div className="wrap">
        <header className="life__head">
          <p className="life__eyebrow">Life at Hibatullah</p>
          <h2 id="life-title" className="life__title">
            Everyday moments, shared with <em>care</em>.
          </h2>
          <p className="life__intro">Real moments from the classrooms and home in {site.locationShort}.</p>
        </header>
        <ul className="life__grid">
          {gallery.map((item) => (
            <li key={item.caption}>
              <figure className="life-tile">
                <Img
                  name={item.image}
                  alt={item.alt}
                  className="img--fill life-tile__img"
                  style={{ '--focus': item.focus }}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                />
                <figcaption className="life-tile__caption">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="life__cta">
          <DonateLink className="btn btn--primary life__cta-btn">
            Sponsor a child for ${facts.sponsorMonthly} a month
            <Icon name="arrowRight" />
          </DonateLink>
        </div>
      </div>
    </section>
  );
}

/** Hidden until real, permitted quotes are added to studentVoices / neighborVoices. */
export function Voices() {
  const voices = [...studentVoices, ...neighborVoices];
  if (!voices.length) return null;
  return (
    <section className="sec sec--white">
      <div className="wrap">
        <SectionHead
          eyebrow="Voices"
          title={
            <>
              Words from our <em>community</em>.
            </>
          }
        />
        <ul className="voice-grid">
          {voices.map((voice, index) => (
            <ScrollReveal as="li" key={voice.name} delay={index * 80}>
              <figure className="voice-card">
                <Icon name="quote" className="voice-card__mark" strokeWidth={1.5} />
                <blockquote className="voice-card__quote">{voice.quote}</blockquote>
                <figcaption className="voice-card__name">{voice.name}</figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function GetInvolved() {
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [sending, setSending] = useState(false);
  const busy = useRef(false);
  const { honeypot, guard } = useFormGuard();
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get('name') || '').trim();
    const email = String(fields.get('email') || '').trim();
    const message = String(fields.get('message') || '').trim();
    if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 2) {
      setFormError('Please enter your name, a valid email address and a short message.');
      return;
    }
    busy.current = true;
    setSending(true);
    setFormError('');
    try {
      await submitForm('message', { type: 'contact', name, email, phone: '', helpType: '', message }, guard());
      setSubmitted(true);
      form.reset();
    } catch {
      setFormError(`We could not send your message just now. Please email ${site.email} or call ${site.phoneDisplay}.`);
    } finally {
      busy.current = false;
      setSending(false);
    }
  };
  return (
    <section id="contact" className="sec sec--white section--anchor">
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="star" />
      <div className="wrap involve">
        <div className="involve__intro">
          <SectionHead
            align="start"
            eyebrow="Get involved"
            title={
              <>
                Share our <em>mission</em>.
              </>
            }
            intro="Become a volunteer, share the page, or get in touch with Shahnewaz Hossain."
          />
          <ScrollReveal className="contact-rows">
            <a href={site.phoneHref} className="contact-row">
              <span className="icon-badge" aria-hidden="true"><Icon name="phone" /></span>
              <span><span className="contact-row__label">Call</span>{site.phoneDisplay}</span>
            </a>
            <a href={site.emailHref} className="contact-row">
              <span className="icon-badge" aria-hidden="true"><Icon name="mail" /></span>
              <span><span className="contact-row__label">Email</span><span className="contact-row__email">{site.email}</span></span>
            </a>
          </ScrollReveal>
          <ScrollReveal className="involve__share">
            <p className="sh__eyebrow sh__eyebrow--plain">Share our mission</p>
            <ShareLinks />
          </ScrollReveal>
        </div>
        <ScrollReveal delay={120}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="contact-form__title">Send us a message</h3>
            {honeypot}
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Message<textarea name="message" rows="4" required /></label>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button type="submit" className="btn btn--primary btn--block" disabled={sending}>{sending ? 'Sending...' : 'Send message'}</button>
            <p className="contact-form__status" aria-live="polite">
              {submitted ? `Thank you. Your message has been sent to ${site.email}.` : `Your message will be sent to ${site.email}.`}
            </p>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   About
   ------------------------------------------------------------------ */

export function AboutStory() {
  return (
    <section id="founder" className="sec sec--white section--anchor">
      <div className="wrap split">
        <ScrollReveal className="split__media">
          <figure className="photo-frame photo-frame--arch">
            <Img name="dorm" alt="Students learning together in the classroom at Hibatullah Orphanage" className="img--fill" sizes="(min-width: 900px) 44vw, 100vw" />
          </figure>
        </ScrollReveal>
        <div className="split__body">
          <SectionHead
            align="start"
            eyebrow="Our story"
            title={
              <>
                More than an <em>orphanage</em>
              </>
            }
          />
          <ScrollReveal className="story">
            {story.map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)} className={index === 0 ? 'story__lead' : undefined}>
                {paragraph}
              </p>
            ))}
            <figure className="quote quote--light story__founder">
              <blockquote className="quote__text">“{founderNote.quote}”</blockquote>
              <figcaption className="quote__source">
                {founderNote.name}, {founderNote.role}
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/** Dedicated founder letter used on /founders-message. */
export function FounderLetter() {
  return (
    <section className="sec sec--white">
      <div className="wrap founder-letter">
        <ScrollReveal className="founder-letter__media">
          <figure className="photo-frame photo-frame--arch founder-letter__photo">
            <Img
              name="hands"
              alt="A teacher with students at Hibatullah Orphanage"
              className="img--fill"
              sizes="(min-width: 900px) 28vw, 80vw"
            />
          </figure>
        </ScrollReveal>
        <ScrollReveal delay={80} className="founder-letter__body">
          <p className="sh__eyebrow sh__eyebrow--start">Founder’s message</p>
          <h2 className="founder-letter__headline">“{founderMessage.headline}”</h2>
          {founderMessage.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="founder-letter__text">
              {paragraph}
            </p>
          ))}
          <p className="founder-letter__closing">{founderMessage.closing}</p>
          <p className="founder-letter__sign">
            <strong>{founderMessage.name}</strong>
            <span>{founderMessage.role}</span>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function TrustPoints() {
  return (
    <section className="sec sec--white">
      <div className="wrap">
        <SectionHead
          eyebrow="Give with confidence"
          title={
            <>
              Trust and <em>accountability</em>.
            </>
          }
          intro={`${site.fullName} is a registered 501(c)(3) nonprofit supporting orphaned children in Bangladesh.`}
        />
        <ul className="cover-grid">
          {trustPoints.map((item, index) => (
            <ScrollReveal as="li" key={item.title} delay={index * 70} className="cover-card">
              <span className="icon-badge icon-badge--lg" aria-hidden="true">
                <Icon name={item.icon} strokeWidth={1.6} />
              </span>
              <h3 className="cover-card__title">{item.title}</h3>
              <p className="cover-card__line">{item.line}</p>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function MissionVision() {
  const icons = { 'Our Mission': 'heart', 'Our Vision': 'eye' };
  return (
    <section className="sec sec--pale">
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="lattice" />
      <div className="wrap">
        <ul className="mv-grid">
          {missionVision.map((item, index) => (
            <ScrollReveal as="li" key={item.title} delay={index * 100}>
              <article className="mv-card">
                <Pattern className="bg-layer mv-card__pattern" opacity={0.22} variant="star" />
                <span className="icon-badge icon-badge--lg" aria-hidden="true">
                  <Icon name={icons[item.title] || 'sparkles'} strokeWidth={1.6} />
                </span>
                <h2 className="mv-card__title">{item.title}</h2>
                <p className="mv-card__body">{item.body}</p>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ValuesSection() {
  return (
    <section className="sec sec--white">
      <div className="wrap">
        <SectionHead
          eyebrow="Our values"
          title={
            <>
              What guides our <em>care</em>.
            </>
          }
        />
        <ul className="value-grid">
          {values.map((value, index) => (
            <ScrollReveal as="li" key={value.name} delay={index * 70} className="value-card">
              <span className="icon-badge icon-badge--lg" aria-hidden="true">
                <Icon name={value.icon} strokeWidth={1.6} />
              </span>
              <h3 className="value-card__name">{value.name}</h3>
              <p className="value-card__meaning">{value.meaning}</p>
              <p className="value-card__line">{value.line}</p>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Daily routine list shared by About (Daily life) and Our Children (Student life). */
function RoutineList({ className = '' }) {
  return (
    <ul className={`routine ${className}`}>
      {residentialLife.map((item, index) => (
        <ScrollReveal as="li" key={item.title} delay={index * 70} className="routine__item">
          <span className="routine__check" aria-hidden="true">
            <Icon name="check" strokeWidth={2.4} />
          </span>
          <div>
            <h3 className="feature__title">{item.title}</h3>
            <p className="feature__line">{item.line}</p>
          </div>
        </ScrollReveal>
      ))}
    </ul>
  );
}

export function DailyLifeSection() {
  return (
    <section className="sec sec--pale">
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="star" />
      <div className="wrap">
        <SectionHead
          eyebrow="Daily life"
          title={
            <>
              A fully <em>residential home</em>.
            </>
          }
        />
        <RoutineList className="routine--grid" />
      </div>
    </section>
  );
}

export function ContactCard() {
  return (
    <section className="sec sec--white">
      <div className="wrap wrap--4xl">
        <ScrollReveal className="contact-panel">
          <Pattern className="bg-layer contact-panel__pattern" opacity={0.16} variant="star" />
          <p className="sh__eyebrow">Contact</p>
          <h2 className="contact-panel__title">
            Speak with <em>{site.contactName}</em>.
          </h2>
          <p className="contact-panel__text">Questions about the orphanage or how to give? Get in touch directly.</p>
          <div className="contact-panel__actions">
            <a href={site.phoneHref} className="contact-tile">
              <span className="icon-badge" aria-hidden="true"><Icon name="phone" /></span>
              <span><span className="contact-row__label">Call</span>{site.phoneDisplay}</span>
            </a>
            <a href={site.emailHref} className="contact-tile">
              <span className="icon-badge" aria-hidden="true"><Icon name="mail" /></span>
              <span><span className="contact-row__label">Email</span><span className="contact-row__email">{site.email}</span></span>
            </a>
          </div>
          <p className="contact-panel__location">
            <Icon name="mapPin" className="i-4" />
            {site.location}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Our Children
   ------------------------------------------------------------------ */

export function ChildrenLife() {
  return (
    <section className="sec sec--white">
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="lattice" />
      <div className="wrap split split--top">
        <div className="split__body">
          <SectionHead
            align="start"
            eyebrow="Student life"
            title={
              <>
                Growing up <em>together</em>, ages {facts.ages}.
              </>
            }
            intro={`The ${facts.children} resident children share a daily routine of learning, meals, study and rest at their home in ${site.location}.`}
          />
        </div>
        <RoutineList />
      </div>
    </section>
  );
}

export function ReminderCard({ reminder, className = 'sec--white' }) {
  return (
    <section className={`sec ${className}`}>
      <div className="wrap wrap--4xl">
        <ScrollReveal as="figure" className="reminder">
          <Pattern className="bg-layer pattern--on-dark" opacity={0.12} variant="star" />
          <p className="sh__eyebrow sh__eyebrow--light">Reminder of the week</p>
          <blockquote className="reminder__text">“{reminder.text}”</blockquote>
          <figcaption className="reminder__source">{reminder.source}</figcaption>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Sponsor an Orphan
   ------------------------------------------------------------------ */

export function SponsorHadith() {
  return (
    <section className="sec sec--navy sec--compact">
      <Pattern className="bg-layer bg-layer--back pattern--on-dark" opacity={0.1} variant="lattice" />
      <div className="wrap wrap--4xl">
        <ScrollReveal as="figure" className="hadith">
          <blockquote className="hadith__text">“{sponsorHadith.text}”</blockquote>
          <figcaption className="hadith__source">{sponsorHadith.source}</figcaption>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function SponsorCovers() {
  return (
    <section className="sec sec--white">
      <div className="wrap">
        <SectionHead
          eyebrow={`What your $${facts.sponsorMonthly} covers`}
          title={
            <>
              One monthly gift. A child's home, meals and <em>education</em>.
            </>
          }
        />
        <ul className="cover-grid">
          {sponsorCovers.map((item, index) => (
            <ScrollReveal as="li" key={item.title} delay={index * 80} className="cover-card">
              <span className="icon-badge icon-badge--lg" aria-hidden="true">
                <Icon name={item.icon} strokeWidth={1.6} />
              </span>
              <h3 className="cover-card__title">{item.title}</h3>
              <p className="cover-card__line">{item.line}</p>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PLAN_CTA = { one: 'Sponsor a child', three: 'Sponsor three' };

export function SponsorPlans() {
  return (
    <section className="sec sec--pale">
      <Pattern className="bg-layer bg-layer--back" opacity={0.14} variant="star" />
      <div className="wrap">
        <SectionHead
          eyebrow="Giving options"
          title={
            <>
              Choose how you would like to <em>help</em>.
            </>
          }
        />
        <ul className="plan-grid">
          {sponsorPlans.map((plan, index) => (
            <ScrollReveal as="li" key={plan.id} delay={index * 90}>
              <article className={`plan${plan.featured ? ' plan--featured' : ''}`}>
                <h3 className="plan__label">{plan.label}</h3>
                <p className="plan__price">
                  {plan.price}
                  <span> {plan.per}</span>
                </p>
                <p className="plan__line">{plan.line}</p>
                <DonateLink className={`btn btn--block ${plan.featured ? 'btn--primary' : 'btn--secondary'}`}>
                  {PLAN_CTA[plan.id] || 'Give once'}
                </DonateLink>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Trust items under the sponsor steps (tax-deductible, secure payment, cancel anytime). */
export function TrustRow({ items }) {
  return (
    <ul className="trust-row-cards">
      {items.map((item, index) => (
        <ScrollReveal as="li" key={item.title} delay={index * 70} className="trust-card">
          <span className="icon-badge" aria-hidden="true">
            <Icon name={item.icon} strokeWidth={1.7} />
          </span>
          <div>
            <strong className="trust-card__title">{item.title}</strong>
            <span className="trust-card__line">{item.line}</span>
          </div>
        </ScrollReveal>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------
   Shared page-level pieces
   ------------------------------------------------------------------ */

/** Inner-page hero (About, Sponsor, Our Children). Put the accent in <em> inside `title`. */
export function PageHero({ eyebrow, title, lead, image, imageAlt, children }) {
  return (
    <section className="page-hero">
      <Pattern className="bg-layer bg-layer--back" opacity={0.16} variant="star" />
      <div className="wrap page-hero__grid">
        <div className="page-hero__copy">
          <p className="sh__eyebrow sh__eyebrow--start">{eyebrow}</p>
          <h1 className="page-hero__title">{title}</h1>
          <p className="page-hero__lead">{lead}</p>
          {children && <div className="page-hero__actions">{children}</div>}
          <p className="page-hero__location">
            <Icon name="mapPin" className="i-4" />
            {site.name}, {site.location}
          </p>
        </div>
        <figure className="page-hero__media">
          <span className="page-hero__ring" aria-hidden="true" />
          <span className="page-hero__arch">
            <Img name={image} alt={imageAlt} className="img--fill" priority sizes="(min-width: 900px) 42vw, 90vw" />
          </span>
        </figure>
      </div>
    </section>
  );
}

/** Closing call-to-action band at the end of every page. */
export function ClosingBand({
  title = (
    <>
      Be the reason a child <em>smiles</em> today.
    </>
  ),
  call = false,
}) {
  return (
    <section className="closing">
      <Pattern className="bg-layer bg-layer--back pattern--on-dark" opacity={0.12} variant="star" />
      <div className="wrap closing__inner">
        <ScrollReveal>
          <h2 className="closing__title">{title}</h2>
          <p className="closing__text">Help care for children at {site.name} in {site.locationShort}.</p>
          <div className="closing__actions">
            <DonateLink className="btn btn--light">
              <Icon name="heart" />
              Donate Now
            </DonateLink>
            {call ? (
              <a href={site.phoneHref} className="btn btn--outline-light">
                <Icon name="phone" />
                Call Us
              </a>
            ) : (
              <DonateLink className="btn btn--outline-light">Sponsor an Orphan</DonateLink>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export { VideoGallery };
