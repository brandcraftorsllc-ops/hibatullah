// POST /api/create-checkout-session — Stripe Checkout for one-time or monthly gifts.
import Stripe from 'stripe';

const MIN_CENTS = 100; // $1
const MAX_CENTS = 100_000_00; // $100,000 hard ceiling

function siteOrigin(req) {
  const fromEnv = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  const proto = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:5173';
  return `${proto}://${host}`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    console.error('[stripe] STRIPE_SECRET_KEY is not configured');
    return res.status(503).json({ ok: false, error: 'Card payments are not configured yet.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : null;
  if (!body) return res.status(400).json({ ok: false, error: 'Invalid request.' });

  const amountDollars = Number(body.amount);
  const monthly = Boolean(body.monthly);
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 200) : '';

  if (!Number.isFinite(amountDollars) || amountDollars <= 0) {
    return res.status(422).json({ ok: false, error: 'Enter a valid gift amount.' });
  }

  const unitAmount = Math.round(amountDollars * 100);
  if (unitAmount < MIN_CENTS) {
    return res.status(422).json({ ok: false, error: 'The minimum gift is $1.' });
  }
  if (unitAmount > MAX_CENTS) {
    return res.status(422).json({ ok: false, error: 'That amount is too large. Please contact us.' });
  }

  try {
    const stripe = new Stripe(secret);
    const origin = siteOrigin(req);
    const label = monthly
      ? `Monthly gift — Hibatullah Orphanage`
      : `One-time gift — Hibatullah Orphanage`;

    const session = await stripe.checkout.sessions.create({
      mode: monthly ? 'subscription' : 'payment',
      submit_type: monthly ? undefined : 'donate',
      billing_address_collection: 'auto',
      customer_creation: monthly ? undefined : 'always',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'usd',
            unit_amount: unitAmount,
            product_data: {
              name: label,
              description: note || 'Supporting orphaned children in Cumilla, Bangladesh.',
            },
            ...(monthly ? { recurring: { interval: 'month' } } : {}),
          },
        },
      ],
      metadata: {
        source: 'hibatullah-website',
        monthly: monthly ? '1' : '0',
        amount_usd: String(amountDollars),
        note,
      },
      success_url: `${origin}/donate?thanks=1`,
      cancel_url: `${origin}/donate?canceled=1`,
    });

    if (!session.url) {
      console.error('[stripe] Checkout session missing url');
      return res.status(502).json({ ok: false, error: 'Could not start checkout.' });
    }

    return res.status(200).json({ ok: true, url: session.url });
  } catch (err) {
    console.error('[stripe] checkout failed:', err && err.message);
    return res.status(502).json({ ok: false, error: 'Could not start secure checkout. Please try again.' });
  }
}
