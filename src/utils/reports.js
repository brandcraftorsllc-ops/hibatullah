// Shared by the public Student Progress section and the upload page.
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const QUARTERS = ['January – March', 'April – June', 'July – September', 'October – December'];

/** "2026-12" → "December 2026"; "2026-Q4" → "October – December 2026" */
export function periodLabel(period) {
  const [year, part] = period.split('-');
  return `${part[0] === 'Q' ? QUARTERS[part[1] - 1] : MONTHS[part - 1]} ${year}`;
}

async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(data?.error || 'Something went wrong. Please try again.');
  return data;
}

const auth = (password) => ({ Authorization: `Bearer ${encodeURIComponent(password)}` });

/** `fresh` skips the short CDN cache, so the upload page always shows the latest list. */
export const fetchReports = (fresh = false) =>
  request(fresh ? `/api/reports?t=${Date.now()}` : '/api/reports').then((data) => data.reports);

export const uploadReport = (password, report) =>
  request('/api/reports', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...auth(password) },
    body: JSON.stringify(report),
  });

export const removeReport = (password, id) =>
  request(`/api/reports?id=${encodeURIComponent(id)}`, { method: 'DELETE', headers: auth(password) });

/** Shrinks a photo to a sensible size for the web and returns it as a data URL. */
export async function prepareImage(file, maxSide = 2000) {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('This file could not be opened. Please choose a JPG or PNG image.');
  });
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.85);
}
