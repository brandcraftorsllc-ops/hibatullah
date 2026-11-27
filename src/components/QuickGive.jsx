import { useState } from 'react';
import DonateLink from './DonateLink.jsx';
import { quickGiveTrust } from '../data/site.js';

const amounts = [4, 22, 30, 60, 120];

export default function QuickGive() {
  const [monthly, setMonthly] = useState(true);
  const [amount, setAmount] = useState(30);
  const [custom, setCustom] = useState('');
  const selectedAmount = amount === 'custom' ? Number(custom) : amount;

  return (
    <section className="quick-give" aria-label="Quick Give">
      <div className="wrap">
        <div className="quick-give__row">
          <h2 className="quick-give__title">Quick Give</h2>
          <div className="quick-give__toggle" role="group" aria-label="Gift frequency">
            <button type="button" aria-pressed={monthly} className={monthly ? 'is-selected' : ''} onClick={() => setMonthly(true)}>
              Monthly
            </button>
            <button type="button" aria-pressed={!monthly} className={!monthly ? 'is-selected' : ''} onClick={() => setMonthly(false)}>
              One-time
            </button>
          </div>
          <div className="quick-give__amounts" aria-label="Choose an amount">
            {amounts.map((value) => (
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
              aria-pressed={amount === 'custom'}
              className={`quick-give__chip${amount === 'custom' ? ' is-selected' : ''}`}
              onClick={() => setAmount('custom')}
            >
              Custom
            </button>
          </div>
          {amount === 'custom' && (
            <label className="quick-give__custom">
              <span className="sr-only">Custom gift amount in dollars</span>
              <span aria-hidden="true">$</span>
              <input
                type="number"
                min="1"
                inputMode="decimal"
                value={custom}
                onChange={(event) => setCustom(event.target.value)}
                placeholder="Amount"
              />
            </label>
          )}
          <DonateLink className="btn btn--primary quick-give__button">Give Now</DonateLink>
        </div>
        <p className="quick-give__message" aria-live="polite">
          {selectedAmount > 0 && amount === 30 && monthly
            ? '$30 a month fully sponsors one child. $4 is one meal.'
            : selectedAmount > 0 && amount === 22 && monthly
              ? "$22 a month covers one child's meals. $4 is one meal."
              : amount === 'custom' && !selectedAmount
                ? 'Choose any amount to support the children.'
                : amount === 'custom'
                  ? `$${selectedAmount}${monthly ? ' a month' : ''} gift selected.`
                  : `$${selectedAmount}${monthly ? ' a month' : ''} gift selected. $4 is one meal.`}
        </p>
        <ul className="quick-give__trust" aria-label="Giving assurances">
          {quickGiveTrust.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </section>
  );
}
