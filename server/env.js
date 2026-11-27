// Minimal .env loader (no dependency). Real environment variables win.
import fs from 'node:fs';
import path from 'node:path';

export function loadEnv(file = path.resolve(process.cwd(), '.env')) {
  if (!fs.existsSync(file)) return;
  for (const raw of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const lineText = raw.trim();
    if (!lineText || lineText.startsWith('#')) continue;
    const eq = lineText.indexOf('=');
    if (eq === -1) continue;
    const key = lineText.slice(0, eq).trim();
    let value = lineText.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}
