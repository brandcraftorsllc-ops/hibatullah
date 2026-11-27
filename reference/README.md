# Reference capture: hibatullahsdemo.base44.app

The source of truth for the replica, captured with Playwright (Chromium 1.65).

| Folder | Contents |
| --- | --- |
| `screenshots/` | Full-page and above-the-fold captures of `/`, `/about`, `/sponsor-an-orphan` at 1440px and 390px, plus the 404 screen |
| `states/` | Interaction states: donation checkout (empty + validation errors), Quick Give toggles, FAQ open, gallery lightbox, privacy dialog, contact form errors, card hover, tier selection, mobile menu, mobile checkout, sticky mobile donate bar, and 1024px / 768px layouts |
| `html/` | Rendered DOM after hydration and scroll (desktop + mobile) |
| `text/` | `document.body.innerText` for each page, verbatim |
| `meta/` | `<head>` meta tags per page |
| `css/` | Compiled site stylesheet (`index-*.css`, plus a prettified copy), Google Fonts CSS, runtime toast styles |
| `js/`, `js-pretty/` | The original compiled bundles. They hold the component structure, Tailwind classes, all copy and data, used for exact values |
| `images/original/` | Full-resolution originals of all 8 photos and the logo |
| `images/*.json` | Image URLs, alt text, rendered sizes, CSS background gradients |
| `network-urls.txt` | Every asset requested by the site |
| `console/` | Console errors seen on the reference (none) |
| `tools/` | Capture/compare scripts used for QA (need `playwright` installed) |

Notes from the inspection:

- Stack: TanStack Start + React, Tailwind v3 (shadcn theme, `--radius: 1.5rem`), framer-motion, Radix accordion, Sonner toasts.
- Forms store records in Base44's database (`Donation`, `Sponsorship`, `Message`). No email is sent by the reference.
- `tailwind-merge` quirks that affect rendering, both reproduced: the Basmala's `leading-[1.85]` is dropped (it renders at 1.6), and `rounded-md` is 22px.
- `[XX]` and `[number]` placeholders are real content on the reference and are kept as is.
