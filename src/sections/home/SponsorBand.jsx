import { useRef, useState } from 'react';
import Lantern from '../../components/Lantern.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import Icon from '../../components/Icon.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import useFormGuard from '../../hooks/useFormGuard.jsx';
import { site, sponsorCovers, sponsorTiersQuick } from '../../data/site.js';
import { EMAIL_RE, onlyAmount, submitForm } from '../../utils/forms.js';

const EMPTY = { name: '', email: '', phone: '', customAmount: '' };
const COVERS_LABEL = { two: 'Covers two children', custom: 'Your amount' };

/** Home "Monthly sponsorship" band with the quick sponsorship sign-up form. */
export default function SponsorBand() {
  const [tier, setTier] = useState('one');
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const busy = useRef(false);
  const { honeypot, guard } = useFormGuard();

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
    if (tier === 'custom' && !(Number(values.customAmount) > 0)) errs.customAmount = 'Enter a monthly amount.';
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
          tier: sponsorTiersQuick.find((t) => t.id === tier)?.label || 'One child',
          monthlyAmount: tier === 'custom' ? Number(values.customAmount) : null,
          source: 'Home page',
        },
        guard(),
      );
      setStatus('done');
    } catch {
      setStatus('idle');
      setFormError("We couldn't send that just now. Please try again, or email us directly.");
    } finally {
      busy.current = false;
    }
  };

  return (
    <section id="sponsor" className="sponsor-band section--isolate section--anchor bg-forest pad-lg">
      <div className="sponsor-band__glow sponsor-band__glow--a animate-drift" aria-hidden="true" />
      <div className="sponsor-band__glow sponsor-band__glow--b animate-drift" aria-hidden="true" />
      <Lantern className="sponsor-band__lantern" glow={0.5} />

      <div className="wrap sponsor-band__grid">
        <ScrollReveal>
          <Eyebrow tone="gold">Monthly sponsorship</Eyebrow>
          <h2 className="h-section h-section--light sponsor-band__title">
            Change one life, <em>every month.</em>
          </h2>
          <p className="sponsor-band__lead">
            Your monthly gift covers a child's food, schooling, clothing and care. You'll receive updates on how your support helps.
          </p>
          <ul className="sponsor-band__covers">
            {sponsorCovers.map((c) => (
              <li key={c.label} className="sponsor-band__cover">
                <span className="icon-chip sponsor-band__cover-icon">
                  <Icon name={c.icon} className="i-4" strokeWidth={1.7} />
                </span>
                <span className="sponsor-band__cover-label">{c.label}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="glass sponsor-card">
            {status === 'done' ? (
              <div className="form-success sponsor-card__done">
                <span className="form-success__icon">
                  <Icon name="check" />
                </span>
                <h3 className="form-success__title">JazakAllahu khayran.</h3>
                <p className="form-success__text">
                  Your sponsorship request is with us. We'll be in touch by email with the next steps, insha'Allah.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                {honeypot}
                <div className="sponsor-card__head">
                  <p className="sponsor-card__price">
                    ${site.sponsorPrice}
                    <span className="sponsor-card__per">/ month</span>
                  </p>
                  <p className="sponsor-card__covers">{COVERS_LABEL[tier] || 'Covers one child'}</p>
                </div>
                <div className="sponsor-card__tiers">
                  {sponsorTiersQuick.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTier(t.id)}
                      aria-pressed={tier === t.id}
                      className={`pill-option${tier === t.id ? ' is-active' : ''}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <div className="stack-3 sponsor-card__fields">
                  <div>
                    <label htmlFor="sponsor-name" className="sr-only">Name</label>
                    <input id="sponsor-name" className="field" placeholder="Name" autoComplete="name" value={values.name} onChange={onChange('name')} aria-invalid={!!errors.name} />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="sponsor-email" className="sr-only">Email</label>
                    <input id="sponsor-email" className="field" placeholder="Email" inputMode="email" autoComplete="email" value={values.email} onChange={onChange('email')} aria-invalid={!!errors.email} />
                    {errors.email && <p className="field-error">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="sponsor-phone" className="sr-only">Phone</label>
                    <input id="sponsor-phone" className="field" placeholder="Phone" inputMode="tel" autoComplete="tel" value={values.phone} onChange={onChange('phone')} />
                  </div>
                  {tier === 'custom' && (
                    <div>
                      <label htmlFor="sponsor-amount" className="sr-only">Monthly amount</label>
                      <input
                        id="sponsor-amount"
                        className="field"
                        placeholder="Monthly amount (USD)"
                        inputMode="numeric"
                        value={values.customAmount}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, customAmount: onlyAmount(e.target.value) }));
                          if (errors.customAmount) setErrors((er) => ({ ...er, customAmount: undefined }));
                        }}
                        aria-invalid={!!errors.customAmount}
                      />
                      {errors.customAmount && <p className="field-error">{errors.customAmount}</p>}
                    </div>
                  )}
                </div>
                {formError && <p className="form-error sponsor-card__error" role="alert">{formError}</p>}
                <button type="submit" disabled={status === 'saving'} className="btn-saffron btn--block sponsor-card__submit">
                  {status === 'saving' ? 'Sending...' : 'Become a Sponsor'}
                </button>
                <p className="sponsor-card__note">Cancel anytime.</p>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
