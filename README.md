# Hibatullah Orphanage website (React + Vite)

A React website for Hibatullah Orphanage with four pages (`/`, `/about`, `/sponsor-an-orphan`, `/our-children`), plain CSS, React Router, Zeffy donation links, and a Node email backend for the contact form. The reference capture is retained in [`reference/`](reference/README.md).

## Requirements

- Node.js 22 or newer (developed on Node 24)

## Install and run locally

```bash
npm install
cp .env.example .env     # then fill in the values (see below)
npm run dev              # Vite on http://localhost:5173 + API on http://localhost:3001
```

`npm run dev` starts both processes. Vite proxies `/api/*` to the API server. You can also run them separately with `npm run dev:web` and `npm run dev:api`.

Without SMTP settings the site works fully, but form submissions show the site's error message ("We couldn't send that just now…"). It never fakes a success.

## Environment variables

| Variable | Needed for | Notes |
| --- | --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | Email | Your SMTP provider. `SMTP_SECURE=true` for port 465. |
| `SMTP_USER`, `SMTP_PASS` | Email | SMTP login. Read on the server only, never sent to the browser. |
| `MAIL_TO` | Email | Inbox that receives every submission. |
| `MAIL_FROM` | Email | Sender address. Required when `SMTP_USER` is not an email address. |
| `SITE_URL`, `VITE_SITE_URL` | SEO + Stripe | Public URL with no trailing slash, e.g. `https://www.hibatullah.org`. Used at build time for canonical URLs and Stripe success/cancel redirects. |
| `STRIPE_SECRET_KEY` | Donations | Server-only Stripe secret/restricted key (`sk_test_…` / `rk_test_…` locally; `sk_live_…` / `rk_live_…` in production). |
| `RATE_LIMIT_MAX` | Optional | Submissions per IP per 10 minutes (default 5). |
| `API_PORT` / `PORT` | Optional | Local API port (default 3001) / production server port. |

Any SMTP service works (Gmail with an app password, Microsoft 365, SendGrid SMTP, Mailgun, Postmark, Resend SMTP, …).

## Forms and email

| Form | Endpoint | Notes |
| --- | --- | --- |
| Contact (home) | `POST /api/message` | Sends a contact message to `MAIL_TO`. |

Server side (`api/_lib/`):

- Validation of every field (name, email, phone format, allowed funds/tiers/options, number ranges, length limits).
- Sanitization: control characters stripped (this blocks email header injection), HTML escaped in the email body.
- Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit.
- Errors are logged to the server console (`[forms:<name>] …`) without personal data.

Client side: the same validation messages as the reference, loading states ("Sending..."), and double-submit protection.

**Payments:** donations open Stripe Checkout via `POST /api/create-checkout-session`. Card details stay on Stripe — never on this site.

## Production build

```bash
SITE_URL=https://your-domain VITE_SITE_URL=https://your-domain npm run build
npm start                # optional: serves dist/ + the API on PORT (default 3001)
```

`npm run build` runs `vite build`, then `scripts/prerender-head.js`. That script writes page-specific metadata for About, Sponsor an Orphan and Our Children, so crawlers see the correct title and description without running JavaScript. It also writes `sitemap.xml` and `robots.txt`.

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel. The settings come from `vercel.json` (framework Vite, build `npm run build`, output `dist`).
2. In **Project → Settings → Environment Variables**, add the variables from the table above for Production (and Preview if wanted).
3. Deploy. The files in `api/` become serverless functions at `/api/create-checkout-session` and `/api/message`. `vercel.json` rewrites every other unknown path to the SPA, so direct links and refreshes work.
4. Check payments: click Donate on the live site and confirm Stripe Checkout opens. Check contact form delivery at `MAIL_TO`; failures show in **Vercel → Logs**.

CLI alternative: `npm i -g vercel && vercel` then `vercel --prod`.

## Project structure

```text
api/                 Serverless form endpoints (also mounted by server/index.js)
  _lib/              validation, mailer, shared handler (spam checks, rate limit)
server/              Express server for local API / self-hosting
scripts/             dev runner, build-time head prerender
public/              fonts (self-hosted woff2), icons
reference/           Inspection capture of the original site
src/
  components/        Header, MobileMenu, Footer, Logo, Icon, Img, QuickGive,
                     VideoGallery, FaqSection, Seo, …
  context/           ToastContext
  data/              site.js (copy and confirmed facts), seo.js
  hooks/             usePresence, useScrollPast, useModalBehavior, useInViewOnce, useFormGuard
  layouts/           SiteLayout (header, main, footer, mobile donate bar)
  pages/             Home, About, SponsorAnOrphan, OurChildren, NotFound
  assets/images/     Optimized WebP files imported through images/index.js
  sections/          Home hero
  styles/            tokens.css (CSS variables), base, components, per-area stylesheets
  utils/forms.js     validation helpers + submitForm()
```

## Student progress reports

The client manages these without a developer, at `/admin/reports`:

1. Enter the password.
2. Choose Monthly or Quarterly, then the month (or quarter) and year.
3. Choose a photo of the report and press **Add report**. It appears on the website within about a minute.
4. To correct a report, press **Remove** beside it and add the new image.

Reports are public, so cover children's full names and private details first.

One-time setup in Vercel: create a **public** Blob store under **Project → Storage** and connect it to the project, add `REPORTS_ADMIN_PASSWORD` (10+ characters) under **Environment Variables**, then redeploy. The local server stores images in `./data` instead.

## Editing content

All confirmed facts, page copy, FAQs and image alt text are in `src/data/site.js`. Donation visibility switches are in `src/config.js`; page metadata is in `src/data/seo.js`. Video titles, posters and client-provided video URLs are configured in `src/components/VideoGallery.jsx`. Colors, fonts, spacing and motion values are CSS variables in `src/styles/tokens.css`.

Current slideshow/gallery images are existing site photos; replace them with consent-cleared photos of the madrasa and children when supplied. Videos are intentionally marked "Video coming soon" until client-approved footage is added.

To change a photo, replace the original in `reference/images/original/` (or edit the file map in the script), then run `npm i -D sharp && node scripts/optimize-images.cjs`. It regenerates the WebP sizes (480 / 800 / full width), the blur placeholders in `src/data/imageMeta.js`, the favicon and the Open Graph image.
