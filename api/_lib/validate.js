// Server-side validation + sanitisation. Never trust the browser.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Strip ASCII control characters (keeps \n and \t only where allowed).
const CONTROL_SINGLE = /[\u0000-\u001F\u007F]/g;
const CONTROL_MULTI = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export class ValidationError extends Error {
  constructor(fields) {
    super('Please check the highlighted fields.');
    this.fields = fields;
  }
}

/** Single-line text: trims, removes control chars (prevents header injection), caps length. */
export function line(value, max = 200) {
  if (value == null) return '';
  return String(value).replace(CONTROL_SINGLE, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Multi-line text: keeps newlines, removes other control chars, caps length. */
export function multiline(value, max = 5000) {
  if (value == null) return '';
  return String(value).replace(/\r\n?/g, '\n').replace(CONTROL_MULTI, '').trim().slice(0, max);
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Small fluent validator collecting per-field errors. */
export function createValidator(body) {
  const errors = {};
  const out = {};
  const api = {
    name(key = 'name') {
      const v = line(body[key], 100);
      if (v.length < 2) errors[key] = 'Please enter your name.';
      out[key] = v;
      return api;
    },
    email(key = 'email') {
      const v = line(body[key], 254).toLowerCase();
      if (!EMAIL_RE.test(v)) errors[key] = 'Please enter a valid email.';
      out[key] = v;
      return api;
    },
    phone(key = 'phone') {
      const v = line(body[key], 40);
      if (v && !/^[0-9+()\-.\s]{5,40}$/.test(v)) errors[key] = 'Please enter a valid phone number.';
      out[key] = v;
      return api;
    },
    oneOf(key, allowed, { required = true, fallback } = {}) {
      const v = line(body[key], 100);
      if (!v && !required) {
        out[key] = fallback ?? '';
        return api;
      }
      if (!allowed.includes(v)) errors[key] = 'Please choose a valid option.';
      out[key] = v;
      return api;
    },
    integer(key, { min = 1, max = 1_000_000, required = true } = {}) {
      const raw = body[key];
      if ((raw === null || raw === undefined || raw === '') && !required) {
        out[key] = null;
        return api;
      }
      const n = Number(raw);
      if (!Number.isInteger(n) || n < min || n > max) errors[key] = 'Please enter a valid number.';
      out[key] = n;
      return api;
    },
    bool(key) {
      out[key] = body[key] === true;
      return api;
    },
    text(key, { min = 0, max = 5000, message = 'Please add a short message.' } = {}) {
      const v = multiline(body[key], max);
      if (v.length < min) errors[key] = message;
      out[key] = v;
      return api;
    },
    line(key, max = 120) {
      out[key] = line(body[key], max);
      return api;
    },
    check(cond, key, message) {
      if (!cond(out)) errors[key] = message;
      return api;
    },
    result() {
      if (Object.keys(errors).length) throw new ValidationError(errors);
      return out;
    },
  };
  return api;
}
