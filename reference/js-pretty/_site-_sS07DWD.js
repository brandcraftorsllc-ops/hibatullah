import { i as e, l as t, r as n, t as r } from "./utils-CIrwtwMh.js";
import { a as i, o as a, t as o } from "./index-DIHqqP2v.js";
import {
  A as s,
  M as c,
  j as l,
  k as u,
  n as d,
  t as f,
  v as p,
  y as m,
} from "./Bismillah-CFcp_VUZ.js";
import { a as h, i as g, n as _, r as v, t as y } from "./Lantern-ATaGxZjX.js";
import { t as b } from "./check-Bj5BgMLj.js";
var x = s(`Instagram`, [
    [
      `rect`,
      {
        width: `20`,
        height: `20`,
        x: `2`,
        y: `2`,
        rx: `5`,
        ry: `5`,
        key: `2e1cvw`,
      },
    ],
    [
      `path`,
      { d: `M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`, key: `9exkf1` },
    ],
    [`line`, { x1: `17.5`, x2: `17.51`, y1: `6.5`, y2: `6.5`, key: `r4j83e` }],
  ]),
  S = s(`Lock`, [
    [
      `rect`,
      {
        width: `18`,
        height: `11`,
        x: `3`,
        y: `11`,
        rx: `2`,
        ry: `2`,
        key: `1w4ew1`,
      },
    ],
    [`path`, { d: `M7 11V7a5 5 0 0 1 10 0v4`, key: `fwvmzm` }],
  ]),
  C = s(`Menu`, [
    [`line`, { x1: `4`, x2: `20`, y1: `12`, y2: `12`, key: `1e0a9i` }],
    [`line`, { x1: `4`, x2: `20`, y1: `6`, y2: `6`, key: `1owob3` }],
    [`line`, { x1: `4`, x2: `20`, y1: `18`, y2: `18`, key: `yk5zj1` }],
  ]),
  w = s(`Youtube`, [
    [
      `path`,
      {
        d: `M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17`,
        key: `1q2vi4`,
      },
    ],
    [`path`, { d: `m10 15 5-3-5-3z`, key: `1jp15x` }],
  ]),
  T = t(e(), 1),
  E = n(),
  D = (e) => e.replace(/\D/g, ``);
function O(e) {
  return D(e)
    .slice(0, 16)
    .replace(/(.{4})/g, `$1 `)
    .trim();
}
function k(e) {
  let t = D(e).slice(0, 4);
  return t.length > 2 ? `${t.slice(0, 2)}/${t.slice(2)}` : t;
}
var A = { name: ``, email: ``, card: ``, expiry: ``, cvc: ``, anonymous: !1 };
function j(e) {
  let t = {};
  (e.name.trim().length < 2 && (t.name = `Please enter your name.`),
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()) ||
      (t.email = `Please enter a valid email.`),
    D(e.card).length < 15 && (t.card = `Enter a 16 digit card number.`));
  let n = D(e.expiry),
    r = Number(n.slice(0, 2));
  return (
    (n.length !== 4 || r < 1 || r > 12) && (t.expiry = `Use MM/YY.`),
    D(e.cvc).length < 3 && (t.cvc = `3 or 4 digits.`),
    t
  );
}
function M({ request: e, onClose: t, onGiven: n }) {
  let i = !!e,
    [a, s] = (0, T.useState)(A),
    [c, l] = (0, T.useState)({}),
    [u, d] = (0, T.useState)(`idle`),
    [f, p] = (0, T.useState)(``);
  ((0, T.useEffect)(() => {
    i && (s(A), l({}), d(`idle`), p(``));
  }, [i, e?.fund, e?.amount, e?.frequency]),
    (0, T.useEffect)(() => {
      if (!i) return;
      let e = (e) => {
        e.key === `Escape` && t();
      };
      document.addEventListener(`keydown`, e);
      let n = document.body.style.overflow;
      return (
        (document.body.style.overflow = `hidden`),
        () => {
          (document.removeEventListener(`keydown`, e),
            (document.body.style.overflow = n));
        }
      );
    }, [i, t]));
  let m = (e) => (t) => {
      let n = e === `anonymous` ? t.target.checked : t.target.value;
      (s((t) => ({
        ...t,
        [e]:
          e === `card`
            ? O(n)
            : e === `expiry`
              ? k(n)
              : e === `cvc`
                ? D(n).slice(0, 4)
                : n,
      })),
        c[e] && l((t) => ({ ...t, [e]: void 0 })));
    },
    v = async (t) => {
      t.preventDefault();
      let r = j(a);
      if ((l(r), !(Object.keys(r).length > 0))) {
        (d(`saving`), p(``));
        try {
          (await o.entities.Donation.create({
            donor_name: a.anonymous ? `Anonymous` : a.name.trim(),
            email: a.email.trim(),
            amount: x,
            fund: e?.fund || `General Sadaqah`,
            frequency: e?.frequency || `one-time`,
            anonymous: a.anonymous,
            status: `new`,
          }),
            d(`done`),
            n?.());
        } catch {
          (d(`idle`),
            p(`We couldn't record your gift just now. Please try again.`));
        }
      }
    },
    x = Number(e?.amount) || 0,
    C = e?.frequency === `monthly`;
  return (0, E.jsx)(h, {
    children:
      i &&
      (0, E.jsxs)(g.div, {
        className: `fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center sm:p-6`,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.25 },
        children: [
          (0, E.jsx)(`div`, {
            className: `absolute inset-0 bg-[#07211b]/72 backdrop-blur-[3px]`,
            onClick: t,
            "aria-hidden": `true`,
          }),
          (0, E.jsxs)(g.div, {
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": `Donation checkout`,
            initial: { y: 28, opacity: 0, scale: 0.98 },
            animate: { y: 0, opacity: 1, scale: 1 },
            exit: { y: 18, opacity: 0 },
            transition: { type: `spring`, stiffness: 240, damping: 26 },
            className: `relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-cream p-6 shadow-[0_40px_100px_-40px_rgba(7,33,27,0.6)] sm:p-7`,
            children: [
              (0, E.jsx)(`button`, {
                type: `button`,
                onClick: t,
                "aria-label": `Close`,
                className: `absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink/50 transition hover:bg-ink/5 hover:text-ink`,
                children: (0, E.jsx)(_, { className: `h-5 w-5` }),
              }),
              u === `done`
                ? (0, E.jsxs)(`div`, {
                    className: `relative py-6 text-center`,
                    children: [
                      (0, E.jsx)(y, {
                        className: `mx-auto h-40 w-24`,
                        glow: 0.95,
                        animated: !1,
                      }),
                      (0, E.jsx)(`h3`, {
                        className: `mt-4 text-[26px] text-forest`,
                        children: `JazakAllahu khayran.`,
                      }),
                      (0, E.jsx)(`p`, {
                        className: `mx-auto mt-3 max-w-[300px] text-[15px] leading-relaxed text-ink/70`,
                        children: `Your gift is on its way to our children.`,
                      }),
                      (0, E.jsx)(`button`, {
                        type: `button`,
                        onClick: t,
                        className: `btn-saffron mt-7 w-full`,
                        children: `Close`,
                      }),
                    ],
                  })
                : (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)(`p`, {
                        className: `label text-clay`,
                        children: `Your gift`,
                      }),
                      (0, E.jsxs)(`div`, {
                        className: `mt-2 flex items-end justify-between gap-4 pr-8`,
                        children: [
                          (0, E.jsxs)(`h3`, {
                            className: `font-heading text-[28px] leading-none text-forest`,
                            children: [
                              `$`,
                              x.toLocaleString(`en-US`),
                              C &&
                                (0, E.jsx)(`span`, {
                                  className: `ml-1 font-body text-[13px] font-medium text-ink/50`,
                                  children: `/ month`,
                                }),
                            ],
                          }),
                          (0, E.jsx)(`span`, {
                            className: `pb-1 font-body text-[13px] font-medium text-ink/60`,
                            children: e?.fund,
                          }),
                        ],
                      }),
                      (0, E.jsxs)(`form`, {
                        onSubmit: v,
                        className: `mt-6 space-y-3.5`,
                        noValidate: !0,
                        children: [
                          (0, E.jsxs)(`div`, {
                            children: [
                              (0, E.jsx)(`label`, {
                                htmlFor: `donor-name`,
                                className: `sr-only`,
                                children: `Name`,
                              }),
                              (0, E.jsx)(`input`, {
                                id: `donor-name`,
                                className: `field`,
                                placeholder: `Name`,
                                autoComplete: `name`,
                                value: a.name,
                                onChange: m(`name`),
                              }),
                              c.name &&
                                (0, E.jsx)(`p`, {
                                  className: `mt-1 pl-1 text-[12px] text-destructive`,
                                  children: c.name,
                                }),
                            ],
                          }),
                          (0, E.jsxs)(`div`, {
                            children: [
                              (0, E.jsx)(`label`, {
                                htmlFor: `donor-email`,
                                className: `sr-only`,
                                children: `Email`,
                              }),
                              (0, E.jsx)(`input`, {
                                id: `donor-email`,
                                className: `field`,
                                placeholder: `Email`,
                                inputMode: `email`,
                                autoComplete: `email`,
                                value: a.email,
                                onChange: m(`email`),
                              }),
                              c.email &&
                                (0, E.jsx)(`p`, {
                                  className: `mt-1 pl-1 text-[12px] text-destructive`,
                                  children: c.email,
                                }),
                            ],
                          }),
                          (0, E.jsxs)(`div`, {
                            children: [
                              (0, E.jsx)(`label`, {
                                htmlFor: `donor-card`,
                                className: `sr-only`,
                                children: `Card number`,
                              }),
                              (0, E.jsxs)(`div`, {
                                className: `relative`,
                                children: [
                                  (0, E.jsx)(`input`, {
                                    id: `donor-card`,
                                    className: r(
                                      `field pr-11`,
                                      c.card && `border-destructive/60`,
                                    ),
                                    placeholder: `Card number`,
                                    inputMode: `numeric`,
                                    autoComplete: `cc-number`,
                                    value: a.card,
                                    onChange: m(`card`),
                                  }),
                                  (0, E.jsx)(S, {
                                    className: `pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35`,
                                  }),
                                ],
                              }),
                              c.card &&
                                (0, E.jsx)(`p`, {
                                  className: `mt-1 pl-1 text-[12px] text-destructive`,
                                  children: c.card,
                                }),
                            ],
                          }),
                          (0, E.jsxs)(`div`, {
                            className: `grid grid-cols-2 gap-3`,
                            children: [
                              (0, E.jsxs)(`div`, {
                                children: [
                                  (0, E.jsx)(`label`, {
                                    htmlFor: `donor-expiry`,
                                    className: `sr-only`,
                                    children: `Expiry`,
                                  }),
                                  (0, E.jsx)(`input`, {
                                    id: `donor-expiry`,
                                    className: r(
                                      `field`,
                                      c.expiry && `border-destructive/60`,
                                    ),
                                    placeholder: `MM / YY`,
                                    inputMode: `numeric`,
                                    autoComplete: `cc-exp`,
                                    value: a.expiry,
                                    onChange: m(`expiry`),
                                  }),
                                  c.expiry &&
                                    (0, E.jsx)(`p`, {
                                      className: `mt-1 pl-1 text-[12px] text-destructive`,
                                      children: c.expiry,
                                    }),
                                ],
                              }),
                              (0, E.jsxs)(`div`, {
                                children: [
                                  (0, E.jsx)(`label`, {
                                    htmlFor: `donor-cvc`,
                                    className: `sr-only`,
                                    children: `Security code`,
                                  }),
                                  (0, E.jsx)(`input`, {
                                    id: `donor-cvc`,
                                    className: r(
                                      `field`,
                                      c.cvc && `border-destructive/60`,
                                    ),
                                    placeholder: `CVC`,
                                    inputMode: `numeric`,
                                    autoComplete: `cc-csc`,
                                    value: a.cvc,
                                    onChange: m(`cvc`),
                                  }),
                                  c.cvc &&
                                    (0, E.jsx)(`p`, {
                                      className: `mt-1 pl-1 text-[12px] text-destructive`,
                                      children: c.cvc,
                                    }),
                                ],
                              }),
                            ],
                          }),
                          (0, E.jsxs)(`label`, {
                            className: `flex min-h-[44px] cursor-pointer items-center gap-3 pt-1`,
                            children: [
                              (0, E.jsx)(`input`, {
                                type: `checkbox`,
                                className: `peer sr-only`,
                                checked: a.anonymous,
                                onChange: m(`anonymous`),
                              }),
                              (0, E.jsx)(`span`, {
                                className: `flex h-5 w-5 items-center justify-center rounded-md border border-ink/25 transition peer-checked:border-forest peer-checked:bg-forest peer-focus-visible:ring-2 peer-focus-visible:ring-saffron`,
                                children:
                                  a.anonymous &&
                                  (0, E.jsx)(b, {
                                    className: `h-3.5 w-3.5 text-cream`,
                                  }),
                              }),
                              (0, E.jsx)(`span`, {
                                className: `font-body text-[14px] text-ink/75`,
                                children: `Give anonymously`,
                              }),
                            ],
                          }),
                          f &&
                            (0, E.jsx)(`p`, {
                              className: `text-[12.5px] text-destructive`,
                              children: f,
                            }),
                          (0, E.jsx)(`button`, {
                            type: `submit`,
                            disabled: u === `saving`,
                            className: `btn-saffron w-full disabled:opacity-70`,
                            children:
                              u === `saving`
                                ? `Sending your gift...`
                                : `Donate`,
                          }),
                          (0, E.jsx)(`p`, {
                            className: `text-center font-body text-[11px] text-ink/40`,
                            children: `Demo checkout, no payment is taken yet.`,
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
        ],
      }),
  });
}
function N({ children: e }) {
  let [t, n] = (0, T.useState)(null),
    [r, i] = (0, T.useState)(0),
    a = (0, T.useCallback)((e = {}) => {
      n({ fund: `General Sadaqah`, frequency: `one-time`, amount: 50, ...e });
    }, []),
    o = (0, T.useCallback)(() => n(null), []),
    s = (0, T.useCallback)(() => i((e) => e + 1), []),
    c = (0, T.useMemo)(
      () => ({ openDonation: a, pulse: r, celebrate: s }),
      [a, r, s],
    );
  return (0, E.jsxs)(l.Provider, {
    value: c,
    children: [e, (0, E.jsx)(M, { request: t, onClose: o, onGiven: s })],
  });
}
function P({
  className: e,
  tone: t = `ink`,
  markSize: n = 34,
  showTagline: i = !1,
}) {
  let a = t === `cream` ? `#FFFCF6` : `#0F5E4B`,
    o = t === `cream` ? `rgba(255,252,246,0.72)` : `rgba(42,38,34,0.6)`;
  return (0, E.jsxs)(`span`, {
    className: r(`flex items-center gap-3`, e),
    children: [
      (0, E.jsxs)(`span`, {
        className: `relative inline-flex shrink-0 items-center justify-center`,
        style: { width: n, height: n },
        children: [
          (0, E.jsx)(`span`, {
            className: `absolute inset-0 rounded-full blur-[7px]`,
            style: {
              background: `radial-gradient(circle, rgba(232,163,61,0.85), rgba(232,163,61,0) 72%)`,
            },
          }),
          (0, E.jsxs)(`svg`, {
            viewBox: `0 0 40 44`,
            width: n,
            height: n,
            fill: `none`,
            className: `relative`,
            "aria-hidden": `true`,
            children: [
              (0, E.jsx)(`path`, {
                d: `M20 1.5v3.5`,
                stroke: `#E8A33D`,
                strokeWidth: `1.5`,
                strokeLinecap: `round`,
              }),
              (0, E.jsx)(`path`, { d: `M13.5 6.5h13l-2 4h-9l-2-4Z`, fill: a }),
              (0, E.jsx)(`path`, {
                d: `M12.5 11.5h15v15.5c0 4.6-3.4 7.5-7.5 7.5s-7.5-2.9-7.5-7.5V11.5Z`,
                fill: `#E8A33D`,
                fillOpacity: `0.92`,
                stroke: a,
                strokeWidth: `1.1`,
              }),
              (0, E.jsx)(`path`, {
                d: `M20 15.5l3.6 4.6-3.6 4.6-3.6-4.6 3.6-4.6Z`,
                fill: `#FFFCF6`,
                fillOpacity: `0.95`,
              }),
              (0, E.jsx)(`path`, {
                d: `M16.5 33.5h7`,
                stroke: a,
                strokeWidth: `1.1`,
                strokeLinecap: `round`,
              }),
              (0, E.jsx)(`path`, {
                d: `M20 36v4.5`,
                stroke: `#E8A33D`,
                strokeWidth: `1.5`,
                strokeLinecap: `round`,
              }),
            ],
          }),
        ],
      }),
      (0, E.jsxs)(`span`, {
        className: `flex flex-col leading-none`,
        children: [
          (0, E.jsx)(`span`, {
            className: `font-heading text-[22px] font-semibold tracking-[-0.01em]`,
            style: { color: a },
            children: `Hibatullah`,
          }),
          (0, E.jsx)(`span`, {
            className: `mt-[6px] font-body text-[9px] font-semibold uppercase`,
            style: { color: o, letterSpacing: `0.42em` },
            children: `Orphanage`,
          }),
          i &&
            (0, E.jsx)(`span`, {
              className: `mt-2 font-body text-[12px] font-normal`,
              style: { color: o },
              children: `Every child is a gift.`,
            }),
        ],
      }),
    ],
  });
}
function F() {
  let [e, t] = (0, T.useState)(!1),
    [n, i] = (0, T.useState)(!1),
    { openDonation: o } = c();
  return (
    (0, T.useEffect)(() => {
      let e = () => i(window.scrollY > 16);
      return (
        e(),
        window.addEventListener(`scroll`, e, { passive: !0 }),
        () => window.removeEventListener(`scroll`, e)
      );
    }, []),
    (0, E.jsxs)(`header`, {
      className: `fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4`,
      children: [
        (0, E.jsxs)(`div`, {
          className: r(
            `glass mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-[24px] px-3 py-2.5 transition-all duration-500 sm:px-5`,
            n
              ? `shadow-[0_26px_60px_-34px_rgba(15,94,75,0.7)]`
              : `shadow-[0_18px_50px_-40px_rgba(15,94,75,0.45)]`,
          ),
          children: [
            (0, E.jsx)(a, {
              to: `/`,
              className: `flex shrink-0 items-center`,
              "aria-label": `Hibatullah Orphanage, home`,
              children: (0, E.jsx)(P, { markSize: 32 }),
            }),
            (0, E.jsx)(`nav`, {
              className: `hidden items-center lg:flex`,
              "aria-label": `Main`,
              children: p.map((e) =>
                (0, E.jsx)(
                  a,
                  {
                    to: e.to,
                    hash: e.hash,
                    className: `rounded-full px-2.5 py-2 font-body text-[13.5px] font-medium text-ink/72 transition hover:bg-white/60 hover:text-forest`,
                    children: e.label,
                  },
                  e.label,
                ),
              ),
            }),
            (0, E.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, E.jsxs)(`a`, {
                  href: m.phoneHref,
                  "aria-label": `Call ${m.phoneDisplay}`,
                  className: `hidden h-11 items-center gap-2 rounded-full border border-forest/20 px-4 font-body text-[13.5px] font-semibold text-forest transition hover:bg-white/60 md:inline-flex`,
                  children: [
                    (0, E.jsx)(u, { className: `h-4 w-4` }),
                    (0, E.jsx)(`span`, {
                      className: `hidden xl:inline`,
                      children: m.phoneDisplay,
                    }),
                  ],
                }),
                (0, E.jsx)(`button`, {
                  type: `button`,
                  onClick: () => o(),
                  className: `btn-saffron !min-h-[44px] !px-4 text-[13.5px] sm:!px-6 sm:text-[15px]`,
                  children: `Donate Now`,
                }),
                (0, E.jsx)(`button`, {
                  type: `button`,
                  onClick: () => t((e) => !e),
                  "aria-expanded": e,
                  "aria-label": e ? `Close menu` : `Open menu`,
                  className: `inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest transition hover:bg-white/60 lg:hidden`,
                  children: e
                    ? (0, E.jsx)(_, { className: `h-5 w-5` })
                    : (0, E.jsx)(C, { className: `h-5 w-5` }),
                }),
              ],
            }),
          ],
        }),
        (0, E.jsx)(h, {
          children:
            e &&
            (0, E.jsxs)(g.nav, {
              "aria-label": `Mobile`,
              initial: { opacity: 0, y: -8 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -8 },
              transition: { duration: 0.22 },
              className: `glass mx-auto mt-2 max-w-7xl overflow-hidden rounded-[24px] p-2 lg:hidden`,
              children: [
                p.map((e) =>
                  (0, E.jsx)(
                    a,
                    {
                      to: e.to,
                      hash: e.hash,
                      onClick: () => t(!1),
                      className: `flex min-h-[48px] items-center rounded-2xl px-4 font-body text-[15px] font-medium text-ink/80 transition hover:bg-white/60 hover:text-forest`,
                      children: e.label,
                    },
                    e.label,
                  ),
                ),
                (0, E.jsxs)(`div`, {
                  className: `mt-2 grid grid-cols-2 gap-2 border-t border-ink/10 p-2 pt-3`,
                  children: [
                    (0, E.jsx)(`button`, {
                      type: `button`,
                      onClick: () => o(),
                      className: `btn-saffron !min-h-[46px] !px-3 text-[14px]`,
                      children: `Donate Now`,
                    }),
                    (0, E.jsxs)(`a`, {
                      href: m.phoneHref,
                      className: `inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-forest/25 font-body text-[14px] font-semibold text-forest`,
                      children: [
                        (0, E.jsx)(u, { className: `h-4 w-4` }),
                        `Call us`,
                      ],
                    }),
                  ],
                }),
              ],
            }),
        }),
      ],
    })
  );
}
var I = {
  privacy: {
    title: `Privacy`,
    body: [
      `We only keep the details you give us when you donate, sponsor a child or send us a message. We use them to thank you, to reply to you and to send the occasional update about the children.`,
      `We never sell or share your details with anyone else. Card details are never stored by us.`,
      `Write to ${m.email} at any time and we will remove your details.`,
    ],
  },
  policy: {
    title: `Donation Policy`,
    body: [
      `Gifts are used for food and daily care, education, housing and building, healthcare, and the running costs of the home, in the shares shown in Where your gift goes.`,
      `Zakat and Sadaqah gifts are kept in their own funds and used only for those purposes.`,
      `Registration: ${m.registration}. We do not describe gifts as tax-deductible until our registration is confirmed.`,
    ],
  },
};
function L({ kind: e, onClose: t }) {
  let n = !!e,
    r = e ? I[e] : null;
  return (0, E.jsx)(h, {
    children:
      n &&
      (0, E.jsxs)(g.div, {
        className: `fixed inset-0 z-[75] flex items-end justify-center p-3 sm:items-center sm:p-6`,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
        children: [
          (0, E.jsx)(`div`, {
            className: `absolute inset-0 bg-[#07211b]/75 backdrop-blur-sm`,
            onClick: t,
            "aria-hidden": `true`,
          }),
          (0, E.jsxs)(g.div, {
            role: `dialog`,
            "aria-modal": `true`,
            "aria-label": r.title,
            initial: { y: 24, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            exit: { y: 16, opacity: 0 },
            transition: { type: `spring`, stiffness: 250, damping: 26 },
            className: `relative w-full max-w-lg rounded-[24px] bg-cream p-6 sm:p-8`,
            children: [
              (0, E.jsx)(`button`, {
                type: `button`,
                onClick: t,
                "aria-label": `Close`,
                className: `absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink/50 transition hover:bg-ink/5 hover:text-ink`,
                children: (0, E.jsx)(_, { className: `h-5 w-5` }),
              }),
              (0, E.jsx)(`h3`, {
                className: `pr-10 text-[24px] text-forest`,
                children: r.title,
              }),
              (0, E.jsx)(`div`, {
                className: `mt-4 space-y-3 font-body text-[14.5px] leading-relaxed text-ink/70`,
                children: r.body.map((e) =>
                  (0, E.jsx)(`p`, { children: e }, e.slice(0, 24)),
                ),
              }),
            ],
          }),
        ],
      }),
  });
}
var R = [
    { label: `Donate`, action: `donate` },
    { label: `Sponsor an Orphan`, to: `/sponsor-an-orphan` },
    { label: `Give Zakat`, to: `/`, hash: `give` },
    { label: `Sadaqah Jariyah`, to: `/`, hash: `give` },
  ],
  z = [
    { label: `About us`, to: `/about` },
    { label: `Our Impact`, to: `/`, hash: `impact` },
    { label: `Life at Hibatullah`, to: `/`, hash: `life` },
    { label: `Volunteer`, to: `/`, hash: `volunteer` },
  ],
  B = [
    { label: `Facebook`, href: `https://www.facebook.com/`, icon: v },
    { label: `Instagram`, href: `https://www.instagram.com/`, icon: x },
    { label: `YouTube`, href: `https://www.youtube.com/`, icon: w },
  ];
function V() {
  let [e, t] = (0, T.useState)(null),
    { openDonation: n } = c(),
    r = new Date().getFullYear();
  return (0, E.jsxs)(`footer`, {
    className: `relative overflow-hidden bg-forest text-cream`,
    children: [
      (0, E.jsx)(`div`, {
        className: `h-px w-full`,
        style: {
          background: `linear-gradient(90deg, transparent, rgba(232,163,61,0.8), transparent)`,
        },
      }),
      (0, E.jsx)(d, {
        className: `pointer-events-none absolute inset-0 text-saffron`,
        opacity: 0.09,
        variant: `lattice`,
      }),
      (0, E.jsxs)(`div`, {
        className: `relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16`,
        children: [
          (0, E.jsxs)(`div`, {
            className: `flex flex-col items-center text-center`,
            children: [
              (0, E.jsx)(f, { className: `text-[22px] sm:text-[26px]` }),
              (0, E.jsx)(`p`, {
                className: `mt-1 font-body text-[10.5px] uppercase tracking-[0.24em] text-cream/40`,
                children: `In the name of Allah, the Most Gracious, the Most Merciful`,
              }),
              (0, E.jsx)(`div`, {
                className: `mt-6 h-px w-24 bg-gradient-to-r from-transparent via-saffron/70 to-transparent`,
              }),
            ],
          }),
          (0, E.jsxs)(`div`, {
            className: `mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-8`,
            children: [
              (0, E.jsxs)(`div`, {
                children: [
                  (0, E.jsx)(P, { tone: `cream`, markSize: 34 }),
                  (0, E.jsx)(`p`, {
                    className: `mt-5 max-w-[26ch] font-body text-[14px] leading-relaxed text-cream/60`,
                    children: `Every child is a gift.`,
                  }),
                  (0, E.jsx)(`div`, {
                    className: `mt-6 flex items-center gap-2`,
                    children: B.map((e) =>
                      (0, E.jsx)(
                        `a`,
                        {
                          href: e.href,
                          target: `_blank`,
                          rel: `noreferrer noopener`,
                          "aria-label": e.label,
                          className: `inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition hover:border-saffron/60 hover:text-saffron`,
                          children: (0, E.jsx)(e.icon, {
                            className: `h-4 w-4`,
                          }),
                        },
                        e.label,
                      ),
                    ),
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                children: [
                  (0, E.jsx)(`p`, {
                    className: `label text-[10px] text-saffron/85`,
                    children: `Give`,
                  }),
                  (0, E.jsx)(`ul`, {
                    className: `mt-4 space-y-2.5`,
                    children: R.map((e) =>
                      (0, E.jsx)(
                        `li`,
                        {
                          children:
                            e.action === `donate`
                              ? (0, E.jsx)(`button`, {
                                  type: `button`,
                                  onClick: () => n(),
                                  className: `font-body text-[14px] text-cream/70 transition hover:text-cream`,
                                  children: e.label,
                                })
                              : (0, E.jsx)(a, {
                                  to: e.to,
                                  hash: e.hash,
                                  className: `font-body text-[14px] text-cream/70 transition hover:text-cream`,
                                  children: e.label,
                                }),
                        },
                        e.label,
                      ),
                    ),
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                children: [
                  (0, E.jsx)(`p`, {
                    className: `label text-[10px] text-saffron/85`,
                    children: `About`,
                  }),
                  (0, E.jsx)(`ul`, {
                    className: `mt-4 space-y-2.5`,
                    children: z.map((e) =>
                      (0, E.jsx)(
                        `li`,
                        {
                          children: (0, E.jsx)(a, {
                            to: e.to,
                            hash: e.hash,
                            className: `font-body text-[14px] text-cream/70 transition hover:text-cream`,
                            children: e.label,
                          }),
                        },
                        e.label,
                      ),
                    ),
                  }),
                ],
              }),
              (0, E.jsxs)(`div`, {
                children: [
                  (0, E.jsx)(`p`, {
                    className: `label text-[10px] text-saffron/85`,
                    children: `Contact`,
                  }),
                  (0, E.jsxs)(`ul`, {
                    className: `mt-4 space-y-2.5 font-body text-[14px] text-cream/70`,
                    children: [
                      (0, E.jsx)(`li`, { children: m.contactName }),
                      (0, E.jsx)(`li`, {
                        children: (0, E.jsx)(`a`, {
                          href: m.emailHref,
                          className: `break-all transition hover:text-cream`,
                          children: m.email,
                        }),
                      }),
                      (0, E.jsx)(`li`, { children: m.location }),
                    ],
                  }),
                  (0, E.jsxs)(`a`, {
                    href: m.phoneHref,
                    className: `mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-saffron/50 px-4 font-body text-[13.5px] font-semibold text-saffron transition hover:bg-saffron hover:text-ink`,
                    children: [
                      (0, E.jsx)(u, { className: `h-4 w-4` }),
                      m.phoneDisplay,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, E.jsxs)(`div`, {
            className: `mt-12 flex flex-col gap-3 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between`,
            children: [
              (0, E.jsxs)(`p`, {
                className: `font-body text-[12px] text-cream/45`,
                children: [m.name, ` · `, m.registration],
              }),
              (0, E.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-[12px] text-cream/60`,
                children: [
                  (0, E.jsxs)(`span`, {
                    children: [`© `, r, ` Hibatullah Orphanage`],
                  }),
                  (0, E.jsx)(`button`, {
                    type: `button`,
                    onClick: () => t(`privacy`),
                    className: `min-h-[32px] transition hover:text-cream`,
                    children: `Privacy`,
                  }),
                  (0, E.jsx)(`button`, {
                    type: `button`,
                    onClick: () => t(`policy`),
                    className: `min-h-[32px] transition hover:text-cream`,
                    children: `Donation Policy`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, E.jsx)(L, { kind: e, onClose: () => t(null) }),
    ],
  });
}
function H() {
  let { openDonation: e } = c(),
    [t, n] = (0, T.useState)(!1);
  return (
    (0, T.useEffect)(() => {
      let e = () => n(window.scrollY > window.innerHeight * 0.72);
      return (
        e(),
        window.addEventListener(`scroll`, e, { passive: !0 }),
        () => window.removeEventListener(`scroll`, e)
      );
    }, []),
    (0, E.jsx)(`div`, {
      className: r(
        `fixed inset-x-0 bottom-0 z-40 px-3 pb-3 transition-all duration-500 lg:hidden`,
        t
          ? `translate-y-0 opacity-100`
          : `pointer-events-none translate-y-6 opacity-0`,
      ),
      style: { paddingBottom: `max(0.75rem, env(safe-area-inset-bottom))` },
      "aria-hidden": !t,
      children: (0, E.jsxs)(`div`, {
        className: `glass flex items-center gap-2 rounded-full p-1.5`,
        children: [
          (0, E.jsx)(`button`, {
            type: `button`,
            onClick: () => e(),
            className: `btn-saffron !min-h-[48px] flex-1 !px-4`,
            children: `Donate`,
          }),
          (0, E.jsxs)(`a`, {
            href: m.phoneHref,
            className: `flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-forest/20 font-body text-[15px] font-semibold text-forest transition hover:bg-white/50`,
            children: [(0, E.jsx)(u, { className: `h-4 w-4` }), `Call`],
          }),
        ],
      }),
    })
  );
}
function U() {
  return (0, E.jsx)(N, {
    children: (0, E.jsxs)(`div`, {
      className: `min-h-screen bg-sand pb-24 lg:pb-0`,
      children: [
        (0, E.jsx)(F, {}),
        (0, E.jsx)(`main`, { children: (0, E.jsx)(i, {}) }),
        (0, E.jsx)(V, {}),
        (0, E.jsx)(H, {}),
      ],
    }),
  });
}
export { U as component };
