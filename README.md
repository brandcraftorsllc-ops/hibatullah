# Hibatullah Orphanage website (React + Vite)

A React replica of https://hibatullahsdemo.base44.app/ with three pages (`/`, `/about`, `/sponsor-an-orphan`), plain CSS, React Router, and a Node email backend for the forms. The reference capture used to build and check it is in [`reference/`](reference/README.md).

## Requirements

- Node.js 18 or newer (developed on Node 24)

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
| `SITE_URL`, `VITE_SITE_URL` | SEO | Public URL with no trailing slash, e.g. `https://www.hibatullah.org`. Used at build time for canonical URLs, `og:url`, JSON-LD and `sitemap.xml`. |
| `RATE_LIMIT_MAX` | Optional | Submissions per IP per 10 minutes (default 5). |
| `API_PORT` / `PORT` | Optional | Local API port (default 3001) / production server port. |

Any SMTP service works (Gmail with an app password, Microsoft 365, SendGrid SMTP, Mailgun, Postmark, Resend SMTP, …).

## Forms and email

| Form | Endpoint | Email subject |
| --- | --- | --- |
| Donation checkout (all "Donate" buttons) | `POST /api/donation` | New donation pledge: $50 to Zakat |
| Sponsorship (home band + Sponsor page) | `POST /api/sponsorship` | New sponsorship request: One child (Name) |
| Volunteer / Contact (home) | `POST /api/message` | Volunteer enquiry from Name |

Server side (`api/_lib/`):

- Validation of every field (name, email, phone format, allowed funds/tiers/options, number ranges, length limits).
- Sanitization: control characters stripped (this blocks email header injection), HTML escaped in the email body.
- Spam protection: hidden honeypot field, minimum fill time, per-IP rate limit.
- Errors are logged to the server console (`[forms:<name>] …`) without personal data.

Client side: the same validation messages as the reference, loading states ("Sending..."), and double-submit protection.

**Payments:** like the reference, the donation dialog is a demo checkout. The card number, expiry and CVC are validated in the browser only and are never sent to the server. To take real payments, connect a payment provider (for example Stripe Checkout) before launch.

## Production build

```bash
SITE_URL=https://your-domain VITE_SITE_URL=https://your-domain npm run build
npm start                # optional: serves dist/ + the API on PORT (default 3001)
```

`npm run build` runs `vite build`, then `scripts/prerender-head.js`. That script writes `dist/about/index.html` and `dist/sponsor-an-orphan/index.html` with page-specific title, description, canonical, Open Graph, Twitter and JSON-LD tags, so crawlers see the correct metadata without running JavaScript. It also writes `sitemap.xml` and `robots.txt`.

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel. The settings come from `vercel.json` (framework Vite, build `npm run build`, output `dist`).
2. In **Project → Settings → Environment Variables**, add the variables from the table above for Production (and Preview if wanted).
3. Deploy. The files in `api/` become serverless functions at `/api/donation`, `/api/sponsorship` and `/api/message`. `vercel.json` rewrites every other unknown path to the SPA, so direct links and refreshes work.
4. Check delivery: submit the contact form on the live site and confirm the email arrives at `MAIL_TO`. If it fails, see **Vercel → Logs** for `[forms:…]` entries.

CLI alternative: `npm i -g vercel && vercel` then `vercel --prod`.

## Project structure

```text
api/                 Serverless form endpoints (also mounted by server/index.js)
  _lib/              validation, mailer, shared handler (spam checks, rate limit)
server/              Express server for local API / self-hosting
scripts/             dev runner, build-time head prerender
public/              fonts (self-hosted woff2), images (WebP), icons
reference/           Inspection capture of the original site
src/
  components/        Header, MobileMenu, Footer, Logo, Icon, Img, ScrollReveal,
                     Modal, DonationModal, PolicyModal, FaqSection, ClosingCTA, Seo, …
  context/           DonationContext (checkout dialog), ToastContext
  data/              site.js (all copy and repeated content), seo.js, imageMeta.js
  hooks/             usePresence, useScrollPast, useModalBehavior, useInViewOnce, useFormGuard
  layouts/           SiteLayout (header, main, footer, mobile donate bar)
  pages/             Home, About, SponsorAnOrphan, NotFound
  sections/          home/, about/, sponsor/ page sections
  styles/            tokens.css (CSS variables), base, components, per-area stylesheets
  utils/forms.js     validation helpers + submitForm()
```

## Editing content

All copy, lists, FAQs, testimonials, funds, plans, contact details and image alt text are in `src/data/site.js`. Page metadata is in `src/data/seo.js`. Colors, fonts, spacing and motion values are CSS variables in `src/styles/tokens.css`.

The reference contains placeholders the orphanage still needs to supply: `[XX]` (sponsorship price), `[number]` (children, meals, statistics), "Sample supporter" testimonials, and the dashed "Founding story / Our story placeholder" notes. They are kept as on the original. Replace them in `src/data/site.js`, and in `src/sections/home/Mission.jsx` and `src/sections/about/AboutSections.jsx` for the notes.

To change a photo, replace the original in `reference/images/original/` (or edit the file map in the script), then run `npm i -D sharp && node scripts/optimize-images.cjs`. It regenerates the WebP sizes (480 / 800 / full width), the blur placeholders in `src/data/imageMeta.js`, the favicon and the Open Graph image.
