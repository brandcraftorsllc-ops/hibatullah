import { useRef, useState } from 'react';
import Pattern from '../../components/Pattern.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import Icon from '../../components/Icon.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import { PageHero } from '../about/AboutSections.jsx';
import useFormGuard from '../../hooks/useFormGuard.jsx';
import { useDonation } from '../../context/DonationContext.jsx';
import { site, sponsorAssurances, sponsorPlans, sponsorProvides, sponsorSteps } from '../../data/site.js';
import { EMAIL_RE, onlyAmount, submitForm } from '../../utils/forms.js';

export function SponsorHero() {
  return (
    <PageHero
      eyebrow="Monthly sponsorship"
      title={
        <>
          Sponsor an Orphan. <em>Change a life, every month.</em>
        </>
      }
      lead="A monthly gift covers a child's meals, schooling, clothing and care, and lets you follow their progress through the year."
      meta={`${site.city} · Cancel anytime`}
      image="meal"
      imageAlt="Children sharing a meal together, seen from behind"
    >
      <a href="#sponsor-form" className="btn-saffron page-hero__cta">
        Start Sponsoring
      </a>
    </PageHero>
  );
}

export function WhatItCovers() {
  return (
    <section className="section bg-sand pad-md sp-covers">
      <Pattern className="bg-layer sp-covers__pattern" opacity={0.05} variant="lattice" />
      <div className="wrap sp-covers__inner">
        <ScrollReveal className="intro-2xl">
          <Eyebrow tone="clay">What it covers</Eyebrow>
          <h2 className="h-section h-section--3">
            What your <em>sponsorship covers.</em>
          </h2>
        </ScrollReveal>
        <div className="sp-covers__grid">
          {sponsorProvides.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 70}>
              <article className="cover-card">
                <span className="cover-card__bar" aria-hidden="true" />
                <h3 className="cover-card__title">{item.title}</h3>
                <p className="cover-card__line">{item.line}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SponsorshipOptions({ selected, onSelect }) {
  return (
    <section id="options" className="section--anchor bg-cream pad-md">
      <div className="wrap">
        <ScrollReveal className="intro-2xl">
          <Eyebrow tone="clay">Sponsorship options</Eyebrow>
          <h2 className="h-section h-section--3">
            Choose how you <em>give each month.</em>
          </h2>
          <p className="sp-options__lead">
            Amounts are set by the orphanage and will be confirmed with you before the first payment.
          </p>
        </ScrollReveal>
        <div className="sp-options__grid">
          {sponsorPlans.map((plan, i) => {
            const active = selected === plan.id;
            return (
              <ScrollReveal key={plan.id} delay={i * 90}>
                <article className={`plan-card${active ? ' is-active' : ''}`}>
                  <p className="label plan-card__label">{plan.label}</p>
                  <p className="plan-card__price">
                    {plan.price}
                    <span className="plan-card__per">{plan.per}</span>
                  </p>
                  <p className="plan-card__line">{plan.line}</p>
                  <button type="button" onClick={() => onSelect(plan.id)} aria-pressed={active} className="plan-card__btn">
                    {active ? 'Selected' : `Choose ${plan.label.toLowerCase()}`}
                  </button>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section bg-sand pad-md">
      <div className="wrap">
        <ScrollReveal className="intro-2xl">
          <Eyebrow tone="clay">How it works</Eyebrow>
          <h2 className="h-section h-section--3">
            Three steps, <em>one child's year.</em>
          </h2>
        </ScrollReveal>
        <div className="sp-steps">
          {sponsorSteps.map((step, i) => (
            <ScrollReveal key={step.title} delay={i * 90}>
              <article className="step-card">
                <span className="icon-chip step-card__num">{i + 1}</span>
                <div>
                  <h3 className="step-card__title">{step.title}</h3>
                  <p className="step-card__line">{step.line}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <div className="sp-assure">
          {sponsorAssurances.map((a, i) => (
            <ScrollReveal key={a.title} delay={i * 70}>
              <div className="assure-card">
                <Icon name={a.icon} className="assure-card__icon" strokeWidth={1.6} />
                <div>
                  <p className="assure-card__title">{a.title}</p>
                  <p className="assure-card__line">{a.line}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const EMPTY = { name: '', email: '', phone: '', children: '1', frequency: 'monthly', amount: '' };

/** Full sponsorship sign-up form. Remounted (reset) whenever the chosen tier changes. */
export function SponsorForm({ tier }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const busy = useRef(false);
  const { honeypot, guard } = useFormGuard();
  const plan = sponsorPlans.find((p) => p.id === tier) || sponsorPlans[0];

  const onChange = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    const errs = {};
    if (values.name.trim().length < 2) errs.name = 'Please enter your name.';
    if (!EMAIL_RE.test(values.email.trim())) errs.email = 'Please enter a valid email.';
    const count = Number(values.children);
    if (!count || count < 1) errs.children = 'Please choose how many children.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    busy.current = true;
    setStatus('saving');
    setFormError('');
    try {
      await submitForm(
        'sponsorship',
        {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          tier: plan.entity,
          childrenCount: count,
          frequency: values.frequency,
          monthlyAmount: values.amount ? Number(values.amount) : null,
          source: 'Sponsor an Orphan page',
        },
        guard(),
      );
      setStatus('done');
    } catch {
      setStatus('idle');
      setFormError(`We couldn't send that just now. Please try again, or call us on ${site.phoneDisplay}.`);
    } finally {
      busy.current = false;
    }
  };

  return (
    <section id="sponsor-form" className="sp-form section--isolate bg-forest pad-md">
      <Pattern className="bg-layer bg-layer--back sp-form__pattern" opacity={0.12} variant="star" />
      <div className="wrap wrap--6xl sp-form__grid">
        <ScrollReveal>
          <Eyebrow tone="gold">Become a sponsor</Eyebrow>
          <h2 className="h-section h-section--light sp-form__title">
            Start your <em>sponsorship.</em>
          </h2>
          <p className="sp-form__lead">
            Tell us a little about you, and {site.contactName} will confirm the details with you before anything begins.
          </p>
          <ul className="sp-form__points">
            <li>
              <Icon name="check" className="sp-form__check" />
              Currently chosen: {plan.label} ({plan.price} {plan.per})
            </li>
            <li>
              <Icon name="check" className="sp-form__check" />
              Cancel anytime, no notice period
            </li>
            <li>
              <Icon name="check" className="sp-form__check" />
              You can also email {site.email}
            </li>
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={110}>
          <div className="glass sp-form__card">
            {status === 'done' ? (
              <div className="form-success sp-form__done">
                <span className="form-success__icon">
                  <Icon name="check" />
                </span>
                <h3 className="form-success__title">JazakAllahu khayran.</h3>
                <p className="form-success__text sp-form__done-text">
                  Your sponsorship request is with us. We'll be in touch by email or phone to confirm the next steps, insha'Allah.
                </p>
                <a href={site.emailHref} className="text-link sp-form__done-email">{site.email}</a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="stack-3-5" noValidate>
                {honeypot}
                <div className="sp-form__row">
                  <div>
                    <label htmlFor="sp-name" className="field-label">Name</label>
                    <input id="sp-name" className="field" autoComplete="name" value={values.name} onChange={onChange('name')} aria-invalid={!!errors.name} />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="sp-email" className="field-label">Email</label>
                    <input id="sp-email" className="field" inputMode="email" autoComplete="email" value={values.email} onChange={onChange('email')} aria-invalid={!!errors.email} />
                    {errors.email && <p className="field-error">{errors.email}</p>}
                  </div>
                </div>
                <div className="sp-form__row">
                  <div>
                    <label htmlFor="sp-phone" className="field-label">Phone</label>
                    <input id="sp-phone" className="field" inputMode="tel" autoComplete="tel" value={values.phone} onChange={onChange('phone')} />
                  </div>
                  <div>
                    <label htmlFor="sp-children" className="field-label">Number of children</label>
                    <select id="sp-children" className="field" value={values.children} onChange={onChange('children')}>
                      {['1', '2', '3', '4', '5'].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                    {errors.children && <p className="field-error">{errors.children}</p>}
                  </div>
                </div>
                <div>
                  <p className="field-label">Monthly or yearly</p>
                  <div className="segmented" role="group" aria-label="Monthly or yearly">
                    {[
                      { id: 'monthly', label: 'Monthly' },
                      { id: 'yearly', label: 'Yearly' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setValues((v) => ({ ...v, frequency: f.id }))}
                        aria-pressed={values.frequency === f.id}
                        className={`segmented__btn${values.frequency === f.id ? ' is-active' : ''}`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
                {tier === 'custom' && (
                  <div>
                    <label htmlFor="sp-amount" className="field-label">Monthly amount (USD)</label>
                    <input
                      id="sp-amount"
                      className="field"
                      inputMode="numeric"
                      placeholder="Enter an amount"
                      value={values.amount}
                      onChange={(e) => setValues((v) => ({ ...v, amount: onlyAmount(e.target.value) }))}
                    />
                  </div>
                )}
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button type="submit" disabled={status === 'saving'} className="btn-saffron btn--block">
                  <Icon name="heart" className="i-4" />
                  {status === 'saving' ? 'Sending...' : 'Become a Sponsor'}
                </button>
                <p className="sp-form__note">No payment is taken on this form. We confirm with you first.</p>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function GiveToday() {
  const { openDonation } = useDonation();
  return (
    <section className="cta section--isolate bg-forest">
      <Pattern className="bg-layer cta__pattern" opacity={0.15} variant="lattice" />
      <div className="wrap wrap--3xl cta__inner">
        <Eyebrow tone="gold" ornament="crescent" center>Give today</Eyebrow>
        <h2 className="cta__title">
          Every child deserves someone <em>in their corner.</em>
        </h2>
        <div className="cta__actions">
          <button type="button" onClick={() => openDonation()} className="btn-saffron">
            <Icon name="heart" className="i-4" />
            Donate Now
          </button>
          <a href={site.phoneHref} className="btn-glass">
            <Icon name="phone" className="i-4" />
            Call Us
          </a>
        </div>
        <p className="cta__meta">
          {site.phoneDisplay} · {site.contactName}
        </p>
      </div>
    </section>
  );
}
