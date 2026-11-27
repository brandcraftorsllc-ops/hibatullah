import { Link } from 'react-router-dom';
import Pattern from '../../components/Pattern.jsx';
import Bismillah from '../../components/Bismillah.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import Img from '../../components/Img.jsx';
import Icon from '../../components/Icon.jsx';
import Quote from '../../components/Quote.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import { aboutMissionVision, dailyLife, quotes, site, values } from '../../data/site.js';

/** Dark page hero shared layout (About + Sponsor use the same structure). */
export function PageHero({ eyebrow, title, lead, meta, image, imageAlt, children }) {
  return (
    <section className="page-hero section--isolate bg-forest">
      <Pattern className="bg-layer bg-layer--back page-hero__pattern" opacity={0.12} variant="star" />
      <div className="wrap page-hero__grid">
        <div>
          <Bismillah className="page-hero__arabic" />
          <Eyebrow tone="gold" className="page-hero__eyebrow">{eyebrow}</Eyebrow>
          <h1 className="page-hero__title">{title}</h1>
          <p className="page-hero__lead">{lead}</p>
          {children}
          <p className="page-hero__meta">{meta}</p>
        </div>
        <div className="page-hero__media">
          <div className="arch page-hero__arch">
            <Img name={image} alt={imageAlt} className="img--portrait" sizes="(min-width: 640px) 384px, 100vw" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutHero() {
  return (
    <PageHero
      eyebrow="About us"
      title={
        <>
          About <em>Hibatullah Orphanage</em>
        </>
      }
      lead={`A home in ${site.city} where orphaned children are cared for with faith, love and education, and given the childhood they deserve.`}
      meta={`${site.city} · United States`}
      image="hands"
      imageAlt="A caretaker's hand holding a child's hand"
    />
  );
}

export function OurStory() {
  return (
    <section className="bg-sand pad-md">
      <div className="wrap">
        <ScrollReveal className="about-story__intro">
          <Eyebrow tone="clay">Our story</Eyebrow>
          <h2 className="h-section h-section--3">
            From one promise to a <em>shared home.</em>
          </h2>
          <p className="about-story__text">
            Hibatullah began with a simple promise: no child who came to us would be left without food, school or someone to care for them. That promise still shapes every day here, from the first breakfast to the last bedtime story.
          </p>
          <p className="placeholder-note about-story__note">
            Our story placeholder: add how Hibatullah began, who founded it, and the first children who came to stay.
          </p>
        </ScrollReveal>
        <div className="about-story__cards">
          {aboutMissionVision.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 100}>
              <article className="arch-card">
                <Pattern className="bg-layer bg-layer--back arch-card__pattern" opacity={0.07} variant="star" />
                <h3 className="arch-card__title">{item.title}</h3>
                <p className="arch-card__body">{item.body}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OurValues() {
  return (
    <section className="about-values bg-cream pad-md">
      <div className="wrap">
        <ScrollReveal className="about-values__intro">
          <Eyebrow tone="clay">Our values</Eyebrow>
          <h2 className="h-section h-section--3">
            What we hold <em>ourselves to.</em>
          </h2>
        </ScrollReveal>
        <div className="about-values__grid">
          {values.map((v, i) => (
            <ScrollReveal key={v.name} delay={i * 80}>
              <article className="value-card">
                <span className="icon-chip value-card__icon">
                  <Icon name={v.icon} className="i-5" strokeWidth={1.6} />
                </span>
                <h3 className="value-card__name">{v.name}</h3>
                <p className="value-card__meaning">{v.meaning}</p>
                <p className="value-card__line">{v.line}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DailyLife() {
  return (
    <section className="bg-sand pad-md">
      <div className="wrap about-daily">
        <ScrollReveal>
          <Eyebrow tone="clay">Daily life</Eyebrow>
          <h2 className="h-section h-section--3">
            An ordinary day, <em>cared for.</em>
          </h2>
          <ul className="about-daily__list">
            {dailyLife.map((d) => (
              <li key={d.title} className="about-daily__item">
                <span className="about-daily__diamond" aria-hidden="true" />
                <div>
                  <h3 className="about-daily__title">{d.title}</h3>
                  <p className="about-daily__line">{d.line}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="about-daily__funds">
            Donations are used for food, education, housing and healthcare, and the{' '}
            <Link to={{ pathname: '/', hash: '#impact' }} className="text-link">
              Where your gift goes
            </Link>{' '}
            section shows how each gift is split.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={120} className="about-daily__side">
          <Quote text={quotes.care.text} source={quotes.care.source} tone="dark" />
          <p className="about-daily__reports">
            We keep our reports simple and honest, and we are glad to answer any question about how gifts are used.
          </p>
          <Link to={{ pathname: '/', hash: '#impact' }} className="btn-outline about-daily__cta">
            See where your gift goes
            <Icon name="arrowRight" className="i-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function AboutContact() {
  return (
    <section className="bg-cream pad-sm">
      <div className="wrap wrap--4xl">
        <ScrollReveal>
          <div className="glass about-contact">
            <Eyebrow tone="clay">Contact</Eyebrow>
            <h2 className="about-contact__title">
              Speak with <em>{site.contactName}</em>
            </h2>
            <p className="about-contact__text">
              Questions about sponsorship, Zakat or visiting the home? Call or write, and you will hear back from {site.contactName} directly.
            </p>
            <div className="about-contact__grid">
              <a href={site.phoneHref} className="contact-tile">
                <span className="icon-chip contact-tile__icon"><Icon name="phone" className="i-4" /></span>
                <span>
                  <span className="contact-tile__label">Call</span>
                  <span className="contact-tile__value">{site.phoneDisplay}</span>
                </span>
              </a>
              <a href={site.emailHref} className="contact-tile">
                <span className="icon-chip contact-tile__icon"><Icon name="mail" className="i-4" /></span>
                <span className="contact-tile__min">
                  <span className="contact-tile__label">Email</span>
                  <span className="contact-tile__value contact-tile__value--email">{site.email}</span>
                </span>
              </a>
            </div>
            <p className="about-contact__location">
              <Icon name="mapPin" className="i-4 about-contact__pin" />
              {site.location}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
