import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { useDonation } from '../../context/DonationContext.jsx';
import { funds, impactFor, quickAmounts, shortImpactFor } from '../../data/site.js';
import { onlyAmount } from '../../utils/forms.js';

const FREQUENCIES = [
  { id: 'one-time', label: 'One-time' },
  { id: 'monthly', label: 'Monthly' },
];

/** Hero donation widget: frequency, fund, preset/custom amount → opens checkout. */
export default function QuickGive({ className = '', defaultFund = 'General Sadaqah', compact = false }) {
  const [frequency, setFrequency] = useState('one-time');
  const [fund, setFund] = useState(defaultFund);
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState('');
  const [useCustom, setUseCustom] = useState(false);
  const { openDonation } = useDonation();
  const value = useCustom ? Number(custom) || 0 : amount;

  return (
    <div className={`glass quick-give ${className}`}>
      <div className="quick-give__top">
        <p className="label tone-clay">Quick give</p>
        <span className="quick-give__secure">Secure</span>
      </div>

      <div className="segmented quick-give__freq">
        {FREQUENCIES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFrequency(f.id)}
            aria-pressed={frequency === f.id}
            className={`segmented__btn quick-give__freq-btn${frequency === f.id ? ' is-active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="select-wrap quick-give__fund">
        <label htmlFor="quick-fund" className="sr-only">Choose a fund</label>
        <select id="quick-fund" value={fund} onChange={(e) => setFund(e.target.value)} className="field quick-give__select">
          {funds.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
        <Icon name="chevronDown" className="select-wrap__chevron" />
      </div>

      <div className="quick-give__amounts">
        {quickAmounts.map((a) => {
          const active = !useCustom && amount === a;
          return (
            <button
              key={a}
              type="button"
              onClick={() => {
                setUseCustom(false);
                setAmount(a);
              }}
              aria-pressed={active}
              className={`amount-btn${active ? ' is-active' : ''}`}
            >
              <span className="amount-btn__value">${a}</span>
              <span className="amount-btn__hint">{shortImpactFor(a)}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setUseCustom(true)}
          aria-pressed={useCustom}
          className={`amount-btn amount-btn--other${useCustom ? ' is-active' : ''}`}
        >
          Other amount
        </button>
      </div>

      {useCustom && (
        <input
          className="field quick-give__custom"
          inputMode="numeric"
          placeholder="Enter an amount"
          value={custom}
          onChange={(e) => setCustom(onlyAmount(e.target.value))}
          aria-label="Custom amount"
        />
      )}

      <p className="quick-give__impact" aria-live="polite">
        <span className="quick-give__impact-amount">${value || 0}</span> {impactFor(value)}
        {frequency === 'monthly' ? ' every month' : ''}.
      </p>

      <button
        type="button"
        onClick={() => openDonation({ fund, frequency, amount: value || 50 })}
        className="btn-saffron btn--block quick-give__cta"
      >
        <Icon name="heart" className="i-4" />
        Give Now
      </button>
      {!compact && <p className="quick-give__note">Zakat, Sadaqah and monthly sponsorship</p>}
    </div>
  );
}
