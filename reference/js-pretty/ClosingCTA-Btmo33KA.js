import { r as e } from "./utils-CIrwtwMh.js";
import { o as t } from "./index-DIHqqP2v.js";
import { A as n, M as r, n as i, y as a } from "./Bismillah-CFcp_VUZ.js";
import { a as o, r as s } from "./Quote-Db-EPVHc.js";
var c = n(`BookOpen`, [
    [`path`, { d: `M12 7v14`, key: `1akyts` }],
    [
      `path`,
      {
        d: `M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,
        key: `ruj8y`,
      },
    ],
  ]),
  l = n(`Mail`, [
    [
      `rect`,
      { width: `20`, height: `16`, x: `2`, y: `4`, rx: `2`, key: `18n3k1` },
    ],
    [`path`, { d: `m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7`, key: `1ocrg3` }],
  ]),
  u = n(`MapPin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  d = e();
function f({ title: e = `Be the reason a child smiles today.` }) {
  let { openDonation: n } = r();
  return (0, d.jsxs)(`section`, {
    className: `relative isolate overflow-hidden bg-forest py-16 text-cream sm:py-20`,
    children: [
      (0, d.jsx)(i, {
        className: `pointer-events-none absolute inset-0 text-saffron`,
        opacity: 0.16,
        variant: `star`,
      }),
      (0, d.jsx)(`div`, {
        className: `pointer-events-none absolute -left-20 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-40 blur-3xl`,
        style: {
          background: `radial-gradient(circle, rgba(232,163,61,0.5), transparent 68%)`,
        },
        "aria-hidden": `true`,
      }),
      (0, d.jsxs)(`div`, {
        className: `relative mx-auto max-w-3xl px-5 text-center sm:px-6`,
        children: [
          (0, d.jsx)(s, {
            tone: `gold`,
            ornament: `crescent`,
            className: `justify-center`,
            children: `Give with an open hand`,
          }),
          (0, d.jsx)(`h2`, {
            className: `mt-4 text-[clamp(1.9rem,4.4vw,3rem)] text-cream`,
            children: e,
          }),
          (0, d.jsxs)(`p`, {
            className: `mx-auto mt-4 max-w-[46ch] font-body text-[16px] leading-relaxed text-cream/75`,
            children: [
              `Your Zakat, Sadaqah and sponsorship keep our children fed, in school and surrounded by people who love them, in `,
              a.city,
              `.`,
            ],
          }),
          (0, d.jsxs)(`div`, {
            className: `mt-8 flex flex-wrap items-center justify-center gap-3`,
            children: [
              (0, d.jsxs)(`button`, {
                type: `button`,
                onClick: () => n(),
                className: `btn-saffron`,
                children: [
                  (0, d.jsx)(o, { className: `h-4 w-4` }),
                  `Donate Now`,
                ],
              }),
              (0, d.jsx)(t, {
                to: `/sponsor-an-orphan`,
                className: `btn-glass`,
                children: `Sponsor an Orphan`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { c as i, u as n, l as r, f as t };
