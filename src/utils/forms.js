// Client-side validation helpers + form submission to the serverless API.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const digits = (v) => v.replace(/\D/g, '');

export const formatCard = (v) =>
  digits(v)
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();

export const formatExpiry = (v) => {
  const d = digits(v).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export const onlyAmount = (v) => v.replace(/[^\d]/g, '').slice(0, 6);

/**
 * POST JSON to /api/<endpoint>. Resolves with the parsed body on 2xx,
 * throws otherwise (network error, validation error, email not configured).
 * `startedAt` lets the server reject bot submissions that arrive too quickly.
 */
export async function submitForm(endpoint, data, { startedAt, honeypot = '' } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, website: honeypot, elapsedMs:startedAt ? Date.now() - startedAt : undefined }),
      signal: controller.signal,
    });
    let body = null;
    try {
      body = await res.json();
    } catch {
      /* non-JSON error page */
    }
    if (!res.ok || !body || body.ok !== true) {
      const err = new Error((body && body.error) || `Request failed (${res.status})`);
      err.status = res.status;
      throw err;
    }
    return body;
  } finally {
    clearTimeout(timer);
  }
}
