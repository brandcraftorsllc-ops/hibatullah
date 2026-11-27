import { useEffect, useRef, useState } from 'react';
import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
import Lantern from './Lantern.jsx';
import useFormGuard from '../hooks/useFormGuard.jsx';
import { EMAIL_RE, digits, formatCard, formatExpiry, submitForm } from '../utils/forms.js';

const EMPTY = { name: '', email: '', card: '', expiry: '', cvc: '', anonymous: false };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email.';
  if (digits(v.card).length < 15) e.card = 'Enter a 16 digit card number.';
  const exp = digits(v.expiry);
  const month = Number(exp.slice(0, 2));
  if (exp.length !== 4 || month < 1 || month > 12) e.expiry = 'Use MM/YY.';
  if (digits(v.cvc).length < 3) e.cvc = '3 or 4 digits.';
  return e;
}

/**
 * Donation checkout dialog. As on the reference this is a demo checkout:
 * card fields are validated in the browser only and are NEVER sent to the
 * server. Only the pledge (name, email, amount, fund, frequency) is posted.
 */
export default function DonationModal({ request, onClose, onGiven }) {
  const open = !!request;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [formError, setFormError] = useState('');
  const busy = useRef(false);
  const { honeypot, guard } = useFormGuard();
  // Keep showing the last request while the exit animation plays.
  const lastRequest = useRef(request);
  if (request) lastRequest.current = request;
  const req = request || lastRequest.current;

  useEffect(() => {
    if (open) {
      setValues(EMPTY);
      setErrors({});
      setStatus('idle');
      setFormError('');
    }
  }, [open, request?.fund, request?.amount, request?.frequency]);

  const amount = Number(req?.amount) || 0;
  const monthly = req?.frequency === 'monthly';

  const onChange = (key) => (e) => {
    const raw = key === 'anonymous' ? e.target.checked : e.target.value;
    const next =
      key === 'card' ? formatCard(raw) : key === 'expiry' ? formatExpiry(raw) : key === 'cvc' ? digits(raw).slice(0, 4) : raw;
    setValues((v) => ({ ...v, [key]: next }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    busy.current = true;
    setStatus('saving');
    setFormError('');
    try {
      await submitForm(
        'donation',
        {
          name: values.anonymous ? 'Anonymous' : values.name.trim(),
          email: values.email.trim(),
          amount,
          fund: req?.fund || 'General Sadaqah',
          frequency: req?.frequency || 'one-time',
          anonymous: values.anonymous,
        },
        guard(),
      );
      setStatus('done');
      onGiven?.();
    } catch {
      setStatus('idle');
      setFormError("We couldn't record your gift just now. Please try again.");
    } finally {
      busy.current = false;
    }
  };

  return (
    <Modal open={open} onClose={onClose} label="Donation checkout" className="donate" overlayClass="modal--sheet" backdropClass="modal__backdrop--donate">
      {status === 'done' ? (
        <div className="donate__done">
          <Lantern className="donate__lantern" glow={0.95} animated={false} />
          <h3 className="donate__done-title">JazakAllahu khayran.</h3>
          <p className="donate__done-text">Your gift is on its way to our children.</p>
          <button type="button" onClick={onClose} className="btn-saffron btn--block donate__done-btn">
            Close
          </button>
        </div>
      ) : (
        <>
          <p className="label tone-clay">Your gift</p>
          <div className="donate__head">
            <h3 className="donate__amount">
              ${amount.toLocaleString('en-US')}
              {monthly && <span className="donate__per">/ month</span>}
            </h3>
            <span className="donate__fund">{req?.fund}</span>
          </div>
          <form onSubmit={onSubmit} className="donate__form stack-3-5" noValidate>
            {honeypot}
            <div>
              <label htmlFor="donor-name" className="sr-only">Name</label>
              <input id="donor-name" className="field" placeholder="Name" autoComplete="name" value={values.name} onChange={onChange('name')} aria-invalid={!!errors.name} />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="donor-email" className="sr-only">Email</label>
              <input id="donor-email" className="field" placeholder="Email" inputMode="email" autoComplete="email" value={values.email} onChange={onChange('email')} aria-invalid={!!errors.email} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="donor-card" className="sr-only">Card number</label>
              <div className="donate__card">
                <input id="donor-card" className={`field donate__card-input${errors.card ? ' field--invalid' : ''}`} placeholder="Card number" inputMode="numeric" autoComplete="cc-number" value={values.card} onChange={onChange('card')} aria-invalid={!!errors.card} />
                <Icon name="lock" className="donate__lock" />
              </div>
              {errors.card && <p className="field-error">{errors.card}</p>}
            </div>
            <div className="donate__row">
              <div>
                <label htmlFor="donor-expiry" className="sr-only">Expiry</label>
                <input id="donor-expiry" className={`field${errors.expiry ? ' field--invalid' : ''}`} placeholder="MM / YY" inputMode="numeric" autoComplete="cc-exp" value={values.expiry} onChange={onChange('expiry')} aria-invalid={!!errors.expiry} />
                {errors.expiry && <p className="field-error">{errors.expiry}</p>}
              </div>
              <div>
                <label htmlFor="donor-cvc" className="sr-only">Security code</label>
                <input id="donor-cvc" className={`field${errors.cvc ? ' field--invalid' : ''}`} placeholder="CVC" inputMode="numeric" autoComplete="cc-csc" value={values.cvc} onChange={onChange('cvc')} aria-invalid={!!errors.cvc} />
                {errors.cvc && <p className="field-error">{errors.cvc}</p>}
              </div>
            </div>
            <label className="checkbox">
              <input type="checkbox" className="sr-only checkbox__input" checked={values.anonymous} onChange={onChange('anonymous')} />
              <span className="checkbox__box">{values.anonymous && <Icon name="check" className="i-3-5" />}</span>
              <span className="checkbox__text">Give anonymously</span>
            </label>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <button type="submit" disabled={status === 'saving'} className="btn-saffron btn--block">
              {status === 'saving' ? 'Sending your gift...' : 'Donate'}
            </button>
            <p className="donate__note">Demo checkout, no payment is taken yet.</p>
          </form>
        </>
      )}
    </Modal>
  );
}
