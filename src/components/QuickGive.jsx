import { useEffect, useRef, useState } from 'react';
import DonateLink from './DonateLink.jsx';
import Icon from './Icon.jsx';
import Img from './Img.jsx';
import Logo from './Logo.jsx';
import { quickGiveAmounts, quickGiveMessage, quickGiveTrust } from '../data/site.js';
import '../styles/quick-give.css';

const formatAmount = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

const TRUST_ICONS = {
  'Tax-deductible': 'shieldCheck',
  'Secure payment': 'lock',
  'Receipt by email': 'mail',
};

/**
 * Quick Give panel under the hero: photo + donation controls.
 * Monthly: pick an amount, then press the pay button.
 * One-time: a preset amount opens Stripe Checkout directly; only Custom shows a pay button.
 */
const DEFAULT_AMOUNT = quickGiveAmounts[2] ?? 25;

export default function QuickGive() {
  const [monthly, setMonthly] = useState(true);
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [custom, setCustom] = useState('');
  const customRef = useRef(null);
  const isCustom = amount === 'custom';
  const selectedAmount = isCustom ? Number(custom) || 0 : amount ?? 0;

  useEffect(() => {
    if (isCustom) customRef.current?.focus();
  }, [isCustom]);

  // Nothing is preselected for one-time gifts, because pressing an amount starts checkout.
  const chooseMonthly = () => {
    setMonthly(true);
    setAmount((current) => current ?? DEFAULT_AMOUNT);
  };
  const chooseOneTime = () => {
    setMonthly(false);
    setAmount((current) => (current === 'custom' ? current : null));
  };

  let ctaLabel = 'Donate';
  if (monthly) ctaLabel = selectedAmount > 0 ? `Give $${formatAmount(selectedAmount)} Monthly` : 'Give Monthly';

  return (
    <section className="quick-give" aria-labelledby="quick-give-title">
      <div className="wrap">
        <div className="quick-give__panel">
          <div className="quick-give__visual">
            <Img
              name="quran"
              alt="Children memorizing the Qur’an at Hibatullah Orphanage"
              className="img--fill quick-give__photo"
              sizes="(min-width: 900px) 40vw, 100vw"
            />
            <div className="quick-give__visual-shade" aria-hidden="true" />
            <p className="quick-give__caption">
              Together We Can Make A <em>Difference</em>
            </p>
          </div>

          <div className="quick-give__form">
            <div className="quick-give__hearts" aria-hidden="true">
              <Icon name="heart" className="quick-give__heart quick-give__heart--a" />
              <Icon name="heart" className="quick-give__heart quick-give__heart--b" />
            </div>

            <div className="quick-give__brand">
              <Logo markSize={30} />
            </div>

            <h2 id="quick-give-title" className="quick-give__title">
              Quick Give
            </h2>
            <p className="quick-give__tagline">
              Small Act. Big <span>Impact.</span>
            </p>

            <div className="quick-give__toggle" role="group" aria-label="Gift frequency">
              <button type="button" aria-pressed={!monthly} className={!monthly ? 'is-selected' : ''} onClick={chooseOneTime}>
                One-time
              </button>
              <button type="button" aria-pressed={monthly} className={monthly ? 'is-selected' : ''} onClick={chooseMonthly}>
                Monthly
              </button>
            </div>

            <div className="quick-give__amounts" role="group" aria-label="Choose an amount">
              {quickGiveAmounts.map((value) => {
                const chipClass = `quick-give__chip${amount === value ? ' is-selected' : ''}`;
                return monthly ? (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={amount === value}
                    className={chipClass}
                    onClick={() => setAmount(value)}
                  >
                    ${value}
                  </button>
                ) : (
                  <DonateLink
                    key={value}
                    className={chipClass}
                    amount={value}
                    onClick={() => setAmount(value)}
                    aria-label={`Give $${value} one time via Stripe secure checkout`}
                  >
                    ${value}
                  </DonateLink>
                );
              })}
              <button
                type="button"
                aria-pressed={isCustom}
                className={`quick-give__chip quick-give__chip--custom${isCustom ? ' is-selected' : ''}`}
                onClick={() => setAmount('custom')}
              >
                <Icon name="pencil" className="i-4" />
                Custom
              </button>
            </div>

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

            {(monthly || isCustom) && (
              <DonateLink
                className="quick-give__cta"
                amount={selectedAmount > 0 ? selectedAmount : undefined}
                monthly={monthly}
                aria-label={`${ctaLabel} via Stripe secure checkout`}
              >
                <Icon name="heart" />
                <span>{ctaLabel}</span>
                <Icon name="arrowRight" />
              </DonateLink>
            )}

            <ul className="quick-give__trust" aria-label="Giving assurances">
              {quickGiveTrust.map((item, index) => (
                <li key={item}>
                  {index > 0 && <span className="quick-give__trust-sep" aria-hidden="true" />}
                  <Icon name={TRUST_ICONS[item] || 'check'} className="quick-give__trust-icon" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="sr-only" aria-live="polite">
              {quickGiveMessage(selectedAmount, monthly)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
