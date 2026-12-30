// /api/reports — student progress report images.
//   GET                      public list of reports
//   POST   { type, period, image }   add a report (admin password)
//   DELETE ?id=...                   remove a report (admin password)
import { createHash, timingSafeEqual } from 'node:crypto';
import { deleteReport, listReports, readLocalReport, saveReport, storageReady } from './_lib/reportStore.js';

const PERIODS = { monthly: /^20\d\d-(0[1-9]|1[0-2])$/, quarterly: /^20\d\d-Q[1-4]$/ };
const MAX_BYTES = 3 * 1024 * 1024; // Vercel accepts request bodies up to 4.5 MB
const MIN_PASSWORD = 10;

// Best-effort, per-instance limit on wrong passwords.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map();

const recentFailures = (ip) => (failures.get(ip) || []).filter((t) => Date.now() - t < WINDOW_MS);
const digest = (text) => createHash('sha256').update(text).digest();

/** Returns null when the password is right, otherwise [status, message]. */
function authError(req) {
  const expected = process.env.REPORTS_ADMIN_PASSWORD || '';
  if (expected.length < MIN_PASSWORD) {
    console.error(`[reports] REPORTS_ADMIN_PASSWORD is missing or shorter than ${MIN_PASSWORD} characters`);
    return [503, 'Report uploads are not set up yet.'];
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
  const recent = recentFailures(ip);
  if (recent.length >= MAX_FAILURES) return [429, 'Too many wrong passwords. Please try again in 10 minutes.'];

  // Sent URL-encoded so any character works in a header.
  let given = '';
  try {
    given = decodeURIComponent(String(req.headers.authorization || '').replace(/^Bearer /, ''));
  } catch {
    // Malformed header: treated as a wrong password.
  }
  if (timingSafeEqual(digest(given), digest(expected))) {
    failures.delete(ip);
    return null;
  }
  if (failures.size > 5000) failures.clear();
  failures.set(ip, [...recent, Date.now()]);
  return [401, 'That password is not correct.'];
}

/** File type from the actual bytes, never from what the browser claims. */
function imageExt(b) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'webp';
  return null;
}

async function handle(req, res) {
  const fail = (status, error) => res.status(status).json({ ok: false, error });

  if (req.method === 'GET') {
    if (req.query.file) {
      const file = await readLocalReport(String(req.query.file));
      if (!file) return fail(404, 'Not found.');
      res.setHeader('Content-Type', file.contentType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      return res.status(200).send(file.bytes);
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30');
    return res.status(200).json({ ok: true, reports: await listReports() });
  }

  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' && req.method !== 'DELETE') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return fail(405, 'Method not allowed.');
  }

  const denied = authError(req);
  if (denied) return fail(...denied);
  if (!storageReady()) {
    console.error('[reports] Vercel Blob is not connected to this project');
    return fail(503, 'Report storage is not set up yet.');
  }

  if (req.method === 'DELETE') {
    const removed = await deleteReport(String(req.query.id || ''));
    return removed ? res.status(200).json({ ok: true }) : fail(404, 'That report was not found.');
  }

  const { type, period, image } = req.body && typeof req.body === 'object' ? req.body : {};
  if (!Object.hasOwn(PERIODS, String(type)) || !PERIODS[type].test(String(period))) {
    return fail(422, 'Please choose a month or quarter.');
  }
  const bytes = Buffer.from(String(image || '').replace(/^data:[^,]*,/, ''), 'base64');
  const ext = imageExt(bytes);
  if (!ext) return fail(422, 'Please choose a JPG, PNG or WebP image.');
  if (bytes.length > MAX_BYTES) return fail(413, 'That image is too large.');
  return res.status(200).json({ ok: true, report: await saveReport({ type, period, bytes, ext }) });
}

export default async function handler(req, res) {
  try {
    return await handle(req, res);
  } catch (err) {
    console.error('[reports] failed:', err && err.message);
    return res.status(502).json({ ok: false, error: 'Something went wrong. Please try again.' });
  }
}
