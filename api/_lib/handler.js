import { ValidationError, escapeHtml } from './validate.js';
import { missingMailConfig, sendMail } from './mailer.js';

// Best-effort, per-instance rate limit: N submissions per IP per window.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = Number(process.env.RATE_LIMIT_MAX || 5);
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (Array.isArray(fwd) ? fwd[0] : fwd || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
}

/** Renders a label/value table for the notification email. */
export function renderEmail(title, rows) {
  const text = `${title}\n\n${rows.map(([k, v]) => `${k}: ${v ?? ''}`).join('\n')}\n`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#2a2622">
<h2 style="color:#0F5E4B;font-size:18px">${escapeHtml(title)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;color:#6b6259;white-space:nowrap"><strong>${escapeHtml(k)}</strong></td><td style="white-space:pre-wrap">${escapeHtml(v ?? '')}</td></tr>`,
    )
    .join('')}</table></div>`;
  return { text, html };
}

/**
 * Wraps a form endpoint with: method + content checks, honeypot and
 * minimum-fill-time spam checks, rate limiting, validation, email delivery
 * and error logging. `build(body)` validates and returns { subject, title, rows, replyTo }.
 */
export function createFormHandler(name, build) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ ok: false, error: 'Method not allowed.' });
    }
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body) return res.status(400).json({ ok: false, error: 'Invalid request.' });

    // Honeypot filled → silently accept and drop (do not tip off bots).
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      console.warn(`[forms:${name}] honeypot triggered, submission dropped`);
      return res.status(200).json({ ok: true });
    }
    // Humans need more than ~1.5s to fill a form.
    if (typeof body.elapsedMs === 'number' && body.elapsedMs < 1500) {
      return res.status(400).json({ ok: false, error: 'Please take a moment and try again.' });
    }
    if (rateLimited(clientIp(req))) {
      return res.status(429).json({ ok: false, error: 'Too many submissions. Please try again later.' });
    }

    let mail;
    try {
      mail = build(body);
    } catch (err) {
      if (err instanceof ValidationError) {
        return res.status(422).json({ ok: false, error: err.message, fields: err.fields });
      }
      console.error(`[forms:${name}] unexpected validation error`, err);
      return res.status(500).json({ ok: false, error: 'Something went wrong.' });
    }

    const missing = missingMailConfig();
    if (missing.length) {
      console.error(`[forms:${name}] email delivery not configured (missing ${missing.join(', ')})`);
      return res.status(503).json({ ok: false, error: 'Email delivery is not configured.' });
    }

    try {
      const { text, html } = renderEmail(mail.title, mail.rows);
      await sendMail({ subject: mail.subject, text, html, replyTo: mail.replyTo });
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error(`[forms:${name}] email delivery failed: ${err && err.message}`);
      return res.status(502).json({ ok: false, error: 'We could not send your message.' });
    }
  };
}
