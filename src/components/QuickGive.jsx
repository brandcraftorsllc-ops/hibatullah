import { useEffect, useRef, useState } from 'react';
import DonateLink from './DonateLink.jsx';
import Icon from './Icon.jsx';
import { quickGiveAmounts, quickGiveMessage, quickGiveTrust } from '../data/site.js';
import '../styles/quick-give.css';

const formatAmount = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

/**
 * Full-width Quick Give bar under the hero.
 * Row 1: heading + frequency toggle, amount pills (incl. custom), Give Now.
 * Row 2: sponsorship description + trust indicators.
 * Zeffy cannot be prefilled, so the selection only shapes the button label
 * and the announcement; the button always opens the Zeffy form.
 */
export default function QuickGive() {
  const [monthly, setMonthly] = useState(true);
  const [amount, setAmount] = useState(30);
  const [custom, setCustom] = useState('');
  const customRef = useRef(null);
  const isCustom = amount === 'custom';
  const selectedAmount = isCustom ? Number(custom) || 0 : amount;

  // Move focus to the custom amount field when "Custom" is chosen.
  useEffect(() => {
    if (isCustom) customRef.current?.focus();
  }, [isCustom]);

  const ctaLabel =
    selectedAmount > 0 ? `Give $${formatAmount(selectedAmount)} ${monthly ? 'monthly' : 'now'}` : 'Give Now';

  return (
    <section className="quick-give" aria-labelledby="quick-give-title">
      <div className="wrap">
        <div className="quick-give__row">
          <div className="quick-give__lead">
            <h2 id="quick-give-title" className="quick-give__title">
              Quick Give
            </h2>
            <div className="quick-give__toggle" role="group" aria-label="Gift frequency">
              <button type="button" aria-pressed={monthly} className={monthly ? 'is-selected' : ''} onClick={() => setMonthly(true)}>
                Monthly
              </button>
              <button type="button" aria-pressed={!monthly} className={!monthly ? 'is-selected' : ''} onClick={() => setMonthly(false)}>
                One-time
              </button>
            </div>
          </div>

          <div className="quick-give__amounts" role="group" aria-label="Choose an amount">
            {quickGiveAmounts.map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={amount === value}
                className={`quick-give__chip${amount === value ? ' is-selected' : ''}`}
                onClick={() => setAmount(value)}
              >
                ${value}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={isCustom}
              className={`quick-give__chip quick-give__chip--custom${isCustom ? ' is-selected' : ''}`}
              onClick={() => setAmount('custom')}
            >
              Custom
            </button>
            {isCustom && (
              <label className="quick-give__custom">
                <span className="sr-only">Custom gift amount in dollars</span>
                <span className="quick-give__currency" aria-hidden="true">$</span>
                <input
                  ref={customRef}
                  type="number"
                  min="1"
                  step="any"
                  inputMode="decimal"
                  value={custom}
                  onChange={(event) => setCustom(event.target.value)}
                  placeholder="Amount"
                />
              </label>
            )}
          </div>

          <DonateLink
            className="btn btn--primary quick-give__cta"
            aria-label={`${ctaLabel} on Zeffy, our secure donation form`}
          >
            {ctaLabel}
          </DonateLink>
        </div>

        <div className="quick-give__meta">
          <p className="quick-give__description">$30 a month fully sponsors one child. $4 is one meal.</p>
          <ul className="quick-give__trust" aria-label="Giving assurances">
            {quickGiveTrust.map((item) => (
              <li key={item}>
                <Icon name="check" className="quick-give__check" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="sr-only" aria-live="polite">
          {quickGiveMessage(selectedAmount, monthly)}
        </p>
      </div>
    </section>
  );
}
