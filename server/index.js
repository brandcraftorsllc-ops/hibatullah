// Local API server (development) and optional self-hosted production server.
// On Vercel the files in /api are deployed as serverless functions instead.
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadEnv } from './env.js';
import donation from '../api/donation.js';
import sponsorship from '../api/sponsorship.js';
import message from '../api/message.js';

loadEnv();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
app.all('/api/donation', wrap(donation));
app.all('/api/sponsorship', wrap(sponsorship));
app.all('/api/message', wrap(message));
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found.' }));

// Serve the production build when it exists (npm run build && npm start).
const dist = path.resolve(__dirname, '../dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { index: false, redirect: false, maxAge: '1h' }));
  app.get('*', (req, res) => {
    const page = path.join(dist, req.path, 'index.html');
    const known = ['/', '/about', '/sponsor-an-orphan'].includes(req.path.replace(/\/$/, '') || '/');
    res.status(known ? 200 : 404).sendFile(known && fs.existsSync(page) ? page : path.join(dist, 'index.html'));
  });
}

// JSON body parse errors etc.
app.use((err, req, res, _next) => {
  console.error('[server]', err && err.message);
  res.status(err.status || 500).json({ ok: false, error: 'Invalid request.' });
});

const port = Number(process.env.PORT || process.env.API_PORT || 3001);
app.listen(port, () => console.log(`API server listening on http://localhost:${port}`));
