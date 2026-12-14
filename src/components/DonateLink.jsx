import { useState } from 'react';
import { DEFAULT_DONATION_AMOUNT } from '../config.js';
import { useToast } from '../context/ToastContext.jsx';

/**
 * Starts a Stripe Checkout session for a one-time or monthly gift.
 * Card details are entered on Stripe's hosted page — never on this site.
 *
 * Optional props:
 * - amount: dollars (number). Defaults to DEFAULT_DONATION_AMOUNT.
 * - monthly: boolean. Defaults to false (one-time).
 * - note: optional string passed through to Stripe metadata / product description.
 */
export default function DonateLink({
  children,
  className = 'btn btn--primary',
  amount,
  monthly = false,
  note = '',
  onClick,
  ...rest
}) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const dollars = Number(amount) > 0 ? Number(amount) : DEFAULT_DONATION_AMOUNT;

  async function startCheckout(event) {
    onClick?.(event);
    if (event?.defaultPrevented) return;
    event?.preventDefault?.();
    if (busy) return;

    setBusy(true);
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: dollars, monthly: Boolean(monthly), note }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.url) {
        throw new Error(data?.error || 'Could not start checkout.');
      }
      window.location.assign(data.url);
    } catch (err) {
      toast?.error?.(err.message || 'Could not start secure checkout.');
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      className={className}
      onClick={startCheckout}
      disabled={busy}
      aria-busy={busy || undefined}
      {...rest}
    >
      {children}
    </button>
  );
}
