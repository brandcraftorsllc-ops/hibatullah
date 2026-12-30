// Storage for student progress report images.
// Production (Vercel): Vercel Blob. Local / self-hosted server: files in ./data.
// The type and period are part of the file path, so no database is needed:
//   reports/monthly/2026-12/<time>-<random>.jpg
//   reports/quarterly/2026-Q4/<time>-<random>.jpg
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { del, list, put } from '@vercel/blob';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const ID_RE = /^reports\/(monthly|quarterly)\/(\d{4}-(?:0[1-9]|1[0-2]|Q[1-4]))\/(\d{13})-[a-f0-9]{8}\.(jpg|png|webp)$/;
const TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

/** Vercel's own disk is read-only, so there it only works once Blob is connected. */
export const storageReady = () => useBlob() || !process.env.VERCEL;

function toReport(id, url) {
  const match = ID_RE.exec(id);
  if (!match) return null;
  return { id, type: match[1], period: match[2], uploadedAt: Number(match[3]), url };
}

const newestFirst = (a, b) => b.period.localeCompare(a.period) || a.uploadedAt - b.uploadedAt;

export async function listReports() {
  if (!storageReady()) return [];
  const reports = [];
  if (useBlob()) {
    let cursor;
    do {
      const page = await list({ prefix: 'reports/', cursor });
      reports.push(...page.blobs.map((blob) => toReport(blob.pathname, blob.url)));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
  } else {
    const files = await fs.readdir(path.join(DATA_DIR, 'reports'), { recursive: true }).catch((err) => {
      if (err.code === 'ENOENT') return [];
      throw err;
    });
    for (const file of files) {
      const id = `reports/${file.split(path.sep).join('/')}`;
      reports.push(toReport(id, `/api/reports?file=${encodeURIComponent(id)}`));
    }
  }
  return reports.filter(Boolean).sort(newestFirst);
}

export async function saveReport({ type, period, bytes, ext }) {
  const id = `reports/${type}/${period}/${Date.now()}-${randomBytes(4).toString('hex')}.${ext}`;
  if (useBlob()) {
    const blob = await put(id, bytes, { access: 'public', contentType: TYPES[ext], addRandomSuffix: false });
    return toReport(id, blob.url);
  }
  const file = path.join(DATA_DIR, id);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, bytes);
  return toReport(id, `/api/reports?file=${encodeURIComponent(id)}`);
}

export async function deleteReport(id) {
  if (!ID_RE.test(id)) return false;
  if (useBlob()) {
    await del(id);
    return true;
  }
  return fs.unlink(path.join(DATA_DIR, id)).then(() => true, (err) => {
    if (err.code === 'ENOENT') return false;
    throw err;
  });
}

/** Local storage only: image bytes for an id, or null. */
export async function readLocalReport(id) {
  if (useBlob() || !ID_RE.test(id)) return null;
  const bytes = await fs.readFile(path.join(DATA_DIR, id)).catch(() => null);
  return bytes && { bytes, contentType: TYPES[id.split('.').pop()] };
}
