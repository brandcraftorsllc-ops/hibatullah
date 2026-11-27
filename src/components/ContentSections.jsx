import { useRef, useState } from 'react';
import { SHOW_CONFIRMED_OPTIONAL_GIVING, SHOW_FOUNDER_MESSAGE } from '../config.js';
import { charityFacts, educationDivisions, facts, founderMessage, gallery, giveOptions, givingSteps, meals, missionVision, neighborVoices, residentialLife, residentialPoints, securityItems, site, studentProgress, studentVoices, values } from '../data/site.js';
import DonateLink from './DonateLink.jsx';
import Icon from './Icon.jsx';
import PhotoPlaceholder from './PhotoPlaceholder.jsx';
import Pattern from './Pattern.jsx';
import ShareLinks from './ShareLinks.jsx';
import VideoGallery from './VideoGallery.jsx';
import useFormGuard from '../hooks/useFormGuard.jsx';
import { EMAIL_RE, submitForm } from '../utils/forms.js';

function Intro({ eyebrow, title, lead }) {
  return (
    <header className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </header>
  );
}

export function NumbersStrip() {
  return (
    <section id="impact" className="number-strip content-section">
      <div className="wrap number-strip__grid">
        {[
          [facts.children, `resident children, ages ${facts.ages}`],
          [facts.staff, 'teachers and caregivers'],
          [facts.mealsPerDay, 'meals a day'],
          [`$${facts.sponsorMonthly}`, 'a month sponsors one child'],
        ].map(([value, label]) => (
          <div className="number-strip__item" key={label}>
            <strong>{value}</strong><span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ResidentialSection() {
  return (
    <section className="content-section residential-section">
      <div className="wrap residential-section__grid">
        <figure className="residential-section__photo arch">
          <PhotoPlaceholder variant="dorm" />
        </figure>
        <div>
          <Intro eyebrow="A fully residential home" title="A place to live, learn and grow together." lead={`In ${site.location}, children have a home, caring adults nearby and a place to learn.`} />
          <ul className="point-list">
            {residentialPoints.map((point) => (
              <li key={point.title}><Icon name={point.icon} /><div><h3>{point.title}</h3><p>{point.line}</p></div></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ProgressStrip() {
  return (
    <section className="progress-strip content-section" aria-labelledby="progress-title">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">Learning and growth</p>
          <h2 id="progress-title">{studentProgress.title}</h2>
        </div>
        <div className="progress-grid">
          {studentProgress.examinations.map((exam) => (
            <article className="progress-card" key={exam.title}>
              <Icon name={exam.icon} />
              <h3>{exam.title}</h3>
              <p>{exam.description}</p>
              <p className="progress-card__status">{exam.status}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="content-section">
      <div className="wrap">
        <Intro eyebrow="Education" title="Five divisions. One path of learning." lead="Quran studies and general subjects are part of each child's education." />
        <ol className="education-path">
          {educationDivisions.map((division, index) => (
            <li key={division.name}><span>{index + 1}</span><div><h3>{division.name}</h3><p>{division.line}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function MealsSection() {
  return (
    <section className="content-section soft-section">
      <div className="wrap">
        <Intro eyebrow="Meals" title="Three meals, every day." />
        <div className="meal-grid">
          {meals.map((meal) => <article className="info-card" key={meal.name}><Icon name={meal.icon} /><h3>{meal.name}</h3><p>{meal.line}</p></article>)}
        </div>
        <p className="meal-note">$22 a month covers one child's meals. A single meal is $4.</p>
      </div>
    </section>
  );
}

export function SecuritySection() {
  return (
    <section className="content-section">
      <div className="wrap">
        <Intro eyebrow="Care and safety" title="Watched over, day and night." />
        <ul className="security-grid">
          {securityItems.map((item) => <li key={item.title}><Icon name={item.icon} /><div><h3>{item.title}</h3><p>{item.line}</p></div></li>)}
        </ul>
      </div>
    </section>
  );
}

export function WaysToGiveSection() {
  const options = giveOptions.filter((option) => !option.zakatOnly || SHOW_CONFIRMED_OPTIONAL_GIVING);
  return (
    <section id="give" className="content-section soft-section">
      <div className="wrap">
        <Intro eyebrow="Ways to give" title="Choose how you would like to help." lead="Every gift supports the children living and learning at Hibatullah." />
        <div className="giving-grid">
          {options.map((option) => (
            <article className="giving-card" key={option.id}>
              <PhotoPlaceholder variant={option.image} className="giving-card__image" />
              <div><p className="eyebrow">{option.title}</p><p className="giving-card__price">{option.price} <span>{option.per}</span></p><p>{option.line}</p>
                <DonateLink className="btn btn--primary">{option.cta}</DonateLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GivingSteps() {
  return (
    <section className="content-section">
      <div className="wrap">
        <Intro eyebrow="How giving works" title="Three simple steps." />
        <ol className="steps-grid">{givingSteps.map((step, index) => <li key={step.title}><span>{index + 1}</span><h3>{step.title}</h3><p>{step.line}</p></li>)}</ol>
      </div>
    </section>
  );
}

export function RegisteredCharity() {
  return (
    <section className="registered-panel content-section">
      <Pattern className="registered-panel__pattern" opacity={0.06} variant="star" />
      <div className="wrap registered-panel__inner">
        <div><p className="eyebrow">Trust and accountability</p><h2>A registered U.S. charity.</h2><p>Hibatullah Orphanage is a U.S. {site.status}. Donations are deductible to the extent allowed by law.</p></div>
        <dl>{charityFacts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
      </div>
    </section>
  );
}

export function LifeGallery() {
  return (
    <section id="life" className="content-section">
      <div className="wrap">
        <Intro eyebrow="Life at Hibatullah" title="Everyday moments, shared with care." lead={`A home for learning, meals and growing up together in ${site.location}.`} />
        <div className="life-grid" aria-label="Photo areas for Hibatullah Orphanage">
          {gallery.map((item) => (
            <PhotoPlaceholder
              key={item.image}
              variant={item.image}
              className="life-grid__photo"
              style={{ aspectRatio: item.aspect }}
            />
          ))}
        </div>
        <div className="center-actions"><DonateLink className="btn btn--primary">Sponsor a child for $30 a month</DonateLink></div>
      </div>
    </section>
  );
}

export function Voices() {
  const voices = [...studentVoices, ...neighborVoices];
  if (!voices.length) return null;
  return <section className="content-section"><div className="wrap"><Intro eyebrow="Voices" title="Words from our community." /><div className="voices-grid">{voices.map((voice) => <blockquote key={voice.name}>{voice.quote}<cite>{voice.name}</cite></blockquote>)}</div></div></section>;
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
    <section id="contact" className="content-section soft-section">
      <div className="wrap involved-grid">
        <div><Intro eyebrow="Get involved" title="Share our mission." lead="Become a volunteer, share the page, or get in touch with Shahnewaz Hossain." />
          <a
            href={`${site.emailHref}?subject=${encodeURIComponent('Volunteer with Hibatullah Orphanage')}`}
            className="btn btn--primary volunteer-cta"
          >
            Become a Volunteer
          </a>
          <p className="contact-links"><a href={site.phoneHref}>{site.phoneDisplay}</a><a href={site.emailHref}>{site.email}</a></p><ShareLinks />
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send us a message</h3>
          {honeypot}
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows="4" required /></label>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button type="submit" className="btn btn--primary" disabled={sending}>{sending ? 'Sending...' : 'Send message'}</button>
          <p aria-live="polite">{submitted ? `Thank you. Your message has been sent to ${site.email}.` : `Your message will be sent to ${site.email}.`}</p>
        </form>
      </div>
    </section>
  );
}

export function AboutStory() {
  return (
    <section className="content-section">
      <div className="wrap story-grid">
        <div><Intro eyebrow="Our story" title="A home where children can grow." />
          <p>Hibatullah Orphanage is a fully residential madrasa in Cumilla, Bangladesh. It is a place for children to live, learn, share meals and grow up together.</p>
        </div>
        <PhotoPlaceholder variant="dorm" className="story-grid__photo" />
      </div>
    </section>
  );
}

export function FounderMessage() {
  if (!SHOW_FOUNDER_MESSAGE || !founderMessage.message || !founderMessage.photo) return null;

  return (
    <section className="content-section founder-message">
      <div className="wrap founder-message__inner">
        <div>
          <Intro eyebrow="From our founder" title="A Message from Our Founder" lead={founderMessage.message} />
          <p className="founder-message__name">{site.contactName}</p>
        </div>
        <PhotoPlaceholder variant={founderMessage.photo} className="founder-message__photo" />
      </div>
    </section>
  );
}

export function MissionVision() {
  return (
    <section className="content-section soft-section">
      <div className="wrap">
        <div className="mission-grid">{missionVision.map((item) => <article className="mission-card" key={item.title}><Pattern className="mission-card__pattern" opacity={0.07} variant="star" /><div><h2>{item.title}</h2><p>{item.body}</p></div></article>)}</div>
      </div>
    </section>
  );
}

export function ValuesSection() {
  return (
    <section className="content-section">
      <div className="wrap"><Intro eyebrow="Our values" title="What guides our care." />
        <div className="values-grid">{values.map((value) => <article key={value.name}><Icon name={value.icon} /><h3>{value.name}</h3><p><strong>{value.meaning}</strong> · {value.line}</p></article>)}</div>
      </div>
    </section>
  );
}

export function DailyLifeSection() {
  return (
    <section className="content-section soft-section">
      <div className="wrap"><Intro eyebrow="Daily life" title="A fully residential home." />
        <ul className="daily-grid">{residentialLife.map((item) => <li key={item.title}><Icon name="check" /><div><h3>{item.title}</h3><p>{item.line}</p></div></li>)}</ul>
      </div>
    </section>
  );
}

export function ChildrenLife() {
  return (
    <section className="content-section soft-section">
      <div className="wrap children-life-grid">
        <div><Intro eyebrow="Student life" title={`Growing up together, ages ${facts.ages}.`} lead={`The ${facts.children} resident children share a daily routine of learning, meals, study and rest at their home in ${site.location}.`} /></div>
        <ul className="daily-grid">{residentialLife.map((item) => <li key={item.title}><Icon name="check" /><div><h3>{item.title}</h3><p>{item.line}</p></div></li>)}</ul>
      </div>
    </section>
  );
}

export function ReminderCard({ reminder }) {
  return <section className="reminder-section content-section"><div className="wrap"><article className="reminder-card"><p className="eyebrow">Reminder of the week</p><blockquote>“{reminder.text}”</blockquote><p>{reminder.source}</p></article></div></section>;
}

export function PageHero({ eyebrow, title, lead, image, children, welcome = false }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero__grid"><div>
        {welcome && <p className="hero__salam">Assalamu Alaikum</p>}
        <p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="page-hero__lead">{lead}</p>
        {children}
        <p className="page-hero__location">{site.name}, {site.location}</p>
      </div><figure className="page-hero__image arch"><PhotoPlaceholder variant={image} /></figure></div>
    </section>
  );
}

export function ContactCard() {
  return (
    <section className="content-section">
      <div className="wrap">
        <div className="contact-panel" aria-label="Contact Hibatullah Orphanage">
          <div className="contact-panel__intro">
            <p className="eyebrow">Contact</p>
            <h2>Speak with {site.contactName}.</h2>
            <p>Questions about the orphanage or how to give? Get in touch directly.</p>
          </div>
          <div className="contact-panel__details">
            <a href={site.phoneHref}><Icon name="phone" /><span><small>Call</small>{site.phoneDisplay}</span></a>
            <a href={site.emailHref}><Icon name="mail" /><span><small>Email</small>{site.email}</span></a>
            <p className="contact-panel__location"><Icon name="mapPin" /><span><small>Location</small>{site.location}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FindUs() {
  return (
    <section id="find-us" className="find-us content-section soft-section">
      <div className={`wrap find-us__inner${site.mapEmbedUrl ? ' has-map' : ''}`}>
        <div className="find-us__copy">
          <Icon name="mapPin" />
          <p className="eyebrow">Find us</p>
          <h2>{site.location}</h2>
          <p>Hibatullah Orphanage is a fully residential home in {site.location}.</p>
        </div>
        {site.mapEmbedUrl && (
          <div className="find-us__map">
            <iframe src={site.mapEmbedUrl} title={`Map of ${site.location}`} loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
}

export function ClosingBand({ title = 'Be the reason a child smiles today.', call = false }) {
  return (
    <section className="closing-band"><Pattern className="closing-band__pattern" opacity={0.1} variant="star" />
      <div className="wrap"><h2>{title}</h2><p>Help care for children at Hibatullah Orphanage in {site.location}.</p>
        <div><DonateLink className="btn btn--light">Donate Now</DonateLink>
          {call ? <a href={site.phoneHref} className="btn btn--outline-light">Call Us</a> : <DonateLink className="btn btn--outline-light">Sponsor an Orphan</DonateLink>}
        </div>
      </div>
    </section>
  );
}

export { VideoGallery };
