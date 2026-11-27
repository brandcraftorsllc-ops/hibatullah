import { useEffect, useRef, useState } from 'react';
import Img from '../../components/Img.jsx';
import Icon from '../../components/Icon.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import useFormGuard from '../../hooks/useFormGuard.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { shareText, site, volunteerOptions } from '../../data/site.js';
import { EMAIL_RE, submitForm } from '../../utils/forms.js';

const EMPTY = { name: '', email: '', phone: '', help: volunteerOptions[0], message: '' };
const MODES = [
  { id: 'volunteer', label: 'Volunteer' },
  { id: 'contact', label: 'Contact' },
];

/** WhatsApp / Facebook share links + copy-link button. */
function ShareRow({ className = '' }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState('');
  const toast = useToast();
  useEffect(() => setUrl(window.location.origin), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success('Link copied. JazakAllahu khayran.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('We could not copy the link. Please copy it from the address bar.');
    }
  };

  const links = [
    { label: 'WhatsApp', icon: 'messageCircle', href: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}` },
    { label: 'Facebook', icon: 'facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];

  return (
    <div className={`share ${className}`}>
      <span className="share__label">Share our mission</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noreferrer noopener" className="share__btn">
          <Icon name={l.icon} className="i-4" />
          {l.label}
        </a>
      ))}
      <button type="button" onClick={copy} className="share__btn">
        {copied ? <Icon name="check" className="i-4 share__copied" /> : <Icon name="copy" className="i-4" />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
    </div>
  );
}

/** Volunteer / Contact tabbed message form. */
function MessageCard({ mode, setMode, cardRef }) {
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
    if (values.message.trim().length < 2) errs.message = 'Please add a short message.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    busy.current = true;
    setStatus('saving');
    setFormError('');
    try {
      await submitForm(
        'message',
        {
          type: mode,
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          helpType: mode === 'volunteer' ? values.help : '',
          message: values.message.trim(),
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
    <div id="contact" ref={cardRef} className="glass message-card section--anchor">
      {status === 'done' ? (
        <div className="form-success message-card__done">
          <span className="form-success__icon">
            <Icon name="check" />
          </span>
          <h3 className="form-success__title message-card__done-title">Thank you! We'll be in touch soon, insha'Allah.</h3>
          <button
            type="button"
            onClick={() => {
              setValues(EMPTY);
              setErrors({});
              setStatus('idle');
            }}
            className="btn-saffron btn--block message-card__again"
          >
            Send another message
          </button>
        </div>
      ) : (
        <>
          <div className="segmented" role="group" aria-label="Message type">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                aria-pressed={mode === m.id}
                className={`segmented__btn${mode === m.id ? ' is-active' : ''}`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="stack-3 message-card__form" noValidate>
            {honeypot}
            <div>
              <label htmlFor="msg-name" className="sr-only">Name</label>
              <input id="msg-name" className="field" placeholder="Name" autoComplete="name" value={values.name} onChange={onChange('name')} aria-invalid={!!errors.name} />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="msg-email" className="sr-only">Email</label>
              <input id="msg-email" className="field" placeholder="Email" inputMode="email" autoComplete="email" value={values.email} onChange={onChange('email')} aria-invalid={!!errors.email} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="msg-phone" className="sr-only">Phone</label>
              <input id="msg-phone" className="field" placeholder="Phone" inputMode="tel" autoComplete="tel" value={values.phone} onChange={onChange('phone')} />
            </div>
            {mode === 'volunteer' && (
              <div>
                <label htmlFor="msg-help" className="sr-only">How you'd like to help</label>
                <select id="msg-help" className="field" value={values.help} onChange={onChange('help')}>
                  {volunteerOptions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label htmlFor="msg-body" className="sr-only">Message</label>
              <textarea
                id="msg-body"
                rows={4}
                className="field"
                placeholder={mode === 'volunteer' ? 'How would you like to help?' : 'How can we help?'}
                value={values.message}
                onChange={onChange('message')}
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="field-error">{errors.message}</p>}
            </div>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button type="submit" disabled={status === 'saving'} className="btn-saffron btn--block">
              {status === 'saving' ? 'Sending...' : 'Send'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

export default function Volunteer() {
  const [mode, setMode] = useState('volunteer');
  const cardRef = useRef(null);
  const becomeVolunteer = () => {
    setMode('volunteer');
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="volunteer" className="volunteer section--isolate section--anchor pad-lg">
      <div className="volunteer__bg">
        <Img name="football" alt="Children playing football in the yard at sunset" className="img--fill" sizes="100vw" />
        <div className="volunteer__tint" />
        <div className="volunteer__shade" />
      </div>
      <div className="wrap volunteer__grid">
        <ScrollReveal>
          <Eyebrow tone="gold">Get involved</Eyebrow>
          <h2 className="h-section h-section--light volunteer__title">
            Join our <em>family of givers.</em>
          </h2>
          <p className="volunteer__lead">Fundraise, volunteer or share our mission.</p>
          <div className="volunteer__cta">
            <button type="button" onClick={becomeVolunteer} className="btn-saffron">
              Become a Volunteer
            </button>
          </div>
          <ShareRow className="volunteer__share" />
          <ul className="volunteer__contacts">
            <li>
              <a href={site.phoneHref} className="volunteer__contact">
                <span className="icon-chip volunteer__chip"><Icon name="phone" className="i-4" /></span>
                <span className="volunteer__contact-text">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="volunteer__contact">
                <span className="icon-chip volunteer__chip"><Icon name="mail" className="i-4" /></span>
                <span className="volunteer__contact-text volunteer__contact-text--email">{site.email}</span>
              </a>
            </li>
            <li className="volunteer__contact volunteer__contact--static">
              <span className="icon-chip volunteer__chip"><Icon name="mapPin" className="i-4" /></span>
              <span className="volunteer__contact-location">{site.location}</span>
            </li>
          </ul>
        </ScrollReveal>
        <ScrollReveal delay={120}>
          <MessageCard mode={mode} setMode={setMode} cardRef={cardRef} />
        </ScrollReveal>
      </div>
    </section>
  );
}
