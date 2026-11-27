import { i as e, l as t, r as n, t as r } from "./utils-CIrwtwMh.js";
import { A as i, n as a } from "./Bismillah-CFcp_VUZ.js";
var o = i(`Heart`, [
    [
      `path`,
      {
        d: `M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z`,
        key: `c3ymky`,
      },
    ],
  ]),
  s = t(e(), 1),
  c = {
    "media.base44.com": `/images/public/`,
    "static.wixstatic.com": `/media/`,
  },
  l = { OPTIMIZED: `optimized`, ORIGINAL: `original`, FALLBACK: `fallback` },
  u = [1, 2, 3],
  d = 6e3;
function f(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e))
    r.startsWith(`data-`) ? (t[r] = i) : (n[r] = i);
  return { wrapperProps: t, imageProps: n };
}
function p(e, t, n) {
  let r = new Set((e || ``).split(/\s+/)),
    i = new Set(n.split(/\s+/));
  return t
    .split(/\s+/)
    .filter(
      (e) => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e),
    )
    .join(` `);
}
function m(e) {
  try {
    let t = new URL(e);
    if (
      t.protocol !== `https:` ||
      t.username ||
      t.password ||
      (t.port && t.port !== `443`)
    )
      return null;
    let n = c[t.hostname];
    if (!n) return null;
    let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i),
      i = r ? r[1] : t.pathname,
      a = i.split(`/`).pop();
    return !i.startsWith(n) ||
      !a ||
      !/\.[a-z0-9]+$/i.test(a) ||
      /\.svg$/i.test(a)
      ? null
      : { baseUrl: `${t.origin}${i}`, filename: a };
  } catch {
    return null;
  }
}
var h = (e) => Math.min(Math.max(Math.round(e), 1), d),
  g = (e) => Math.min(1, Math.max(0, e));
function _(
  { baseUrl: e, filename: t },
  { width: n, height: r, crop: i, focalPoint: a, quality: o },
) {
  let s = [`w_${h(n)}`, `h_${h(r || n)}`];
  i && s.push(a ? `fp_${g(a.x).toFixed(2)}_${g(a.y).toFixed(2)}` : `al_c`);
  let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
  return (
    s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`),
    `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`
  );
}
function v(e, t) {
  return u
    .map(
      (n) =>
        `${_(e, { ...t, width: t.width * n, height: t.height ? t.height * n : void 0 })} ${n}x`,
    )
    .join(`, `);
}
function y(e, t) {
  return t?.baseUrl || e;
}
function b(e) {
  return e === l.OPTIMIZED ? l.ORIGINAL : l.FALLBACK;
}
function x(e) {
  let [t, n] = s.useState(null);
  return (
    s.useLayoutEffect(() => {
      let t = e.current;
      if (!t) return;
      let r = t.getBoundingClientRect();
      n({ width: r.width, height: r.height });
      let i = new ResizeObserver(([e]) => {
        let { width: t, height: r } = e.contentRect;
        n({ width: t, height: r });
      });
      return (i.observe(t), () => i.disconnect());
    }, [e]),
    t
  );
}
function S(
  {
    parsed: e,
    fittingType: t,
    focalPoint: n,
    quality: i,
    className: a,
    onLoad: o,
    onSourceChange: c,
  },
  l,
) {
  let u = s.useRef(null),
    d = s.useRef(null),
    f = x(u),
    [m, h] = s.useState(!1);
  (s.useImperativeHandle(l, () => d.current),
    s.useEffect(() => h(!1), [e.baseUrl]),
    s.useEffect(() => {
      let e = u.current,
        t = (t) =>
          c(t.detail.src, p(a, e.className, r(`inline-block relative`, a)));
      return (
        e.addEventListener(`base44:image-replace`, t),
        () => e.removeEventListener(`base44:image-replace`, t)
      );
    }, [a, c]));
  let g = t !== `fit`;
  return {
    wrapperRef: u,
    imgRef: d,
    loaded: m,
    options: f && {
      width: f.width || 1024,
      height: f.height || void 0,
      crop: g,
      focalPoint: g ? n : void 0,
      quality: i,
    },
    handleLoad: (e) => {
      (h(!0), o?.(e));
    },
  };
}
var C = n(),
  w = s.forwardRef(
    (
      {
        src: e,
        parsed: t,
        fittingType: n,
        focalPoint: i,
        quality: a,
        className: o,
        style: s,
        aspectRatio: c,
        onLoad: l,
        onSourceChange: u,
        ...d
      },
      p,
    ) => {
      let {
          wrapperRef: m,
          imgRef: h,
          loaded: g,
          options: y,
          handleLoad: b,
        } = S(
          {
            parsed: t,
            fittingType: n,
            focalPoint: i,
            quality: a,
            className: o,
            onLoad: l,
            onSourceChange: u,
          },
          p,
        ),
        { wrapperProps: x, imageProps: w } = f(d);
      return (0, C.jsx)(`span`, {
        ref: m,
        className: r(`inline-block relative`, o),
        style: { aspectRatio: c, ...s },
        ...x,
        "data-base44-image": ``,
        "data-base44-image-src": e,
        children: (0, C.jsxs)(`span`, {
          "data-source-location": void 0,
          className: `block relative w-full h-full overflow-hidden`,
          children: [
            y &&
              !g &&
              (0, C.jsx)(`img`, {
                "data-source-location": void 0,
                src: _(t, {
                  ...y,
                  width: 20,
                  height: y.height
                    ? Math.max(1, Math.round((20 * y.height) / y.width))
                    : void 0,
                  quality: 20,
                }),
                alt: ``,
                "aria-hidden": `true`,
                className: `w-full h-full inset-0 absolute`,
                style: {
                  objectFit: n === `fit` ? `contain` : `cover`,
                  filter: `blur(10px)`,
                  transform: `scale(1.1)`,
                },
              }),
            y &&
              (0, C.jsx)(`img`, {
                "data-source-location": void 0,
                ref: h,
                src: _(t, y),
                srcSet: v(t, y),
                loading: `lazy`,
                className: r(
                  `w-full h-full inset-0 absolute`,
                  n === `fit` ? `object-contain` : `object-cover`,
                ),
                onLoad: b,
                ...w,
              }),
          ],
        }),
      });
    },
  );
w.displayName = `ResponsiveImage`;
var T = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`,
  E = s.forwardRef(
    (
      {
        src: e,
        fittingType: t = `fill`,
        originWidth: n,
        originHeight: r,
        focalPointX: i,
        focalPointY: a,
        quality: o = 90,
        onError: c,
        ...u
      },
      d,
    ) => {
      let [f, p] = s.useState(null),
        h = f?.source === e ? f : null,
        g = h ? h.value : e,
        _ = (t, n) =>
          p({
            source: e,
            value: t,
            className: n,
            sourceClassName: u.className,
          });
      s.useEffect(() => p(null), [e]);
      let v = g && g !== T ? m(g) : null,
        x = v ? l.OPTIMIZED : l.ORIGINAL,
        [S, E] = s.useState({ src: g, mode: x }),
        D = S.src === g ? S.mode : x;
      s.useEffect(() => {
        E({ src: g, mode: x });
      }, [g, x]);
      let O = (e) => {
          if (D === l.FALLBACK) return;
          let t = b(D);
          (E({ src: g, mode: t }), t === l.FALLBACK && c?.(e));
        },
        k = {
          ...u,
          className:
            h && h.sourceClassName === u.className ? h.className : u.className,
          onError: O,
        };
      if (!g)
        return (0, C.jsx)(`img`, {
          ref: d,
          src: T,
          ...k,
          "data-empty-image": !0,
        });
      let A = D === l.OPTIMIZED ? v : null;
      if (!A) {
        let e = D === l.FALLBACK,
          t = e ? T : y(g, v);
        return (0, C.jsx)(`img`, {
          ref: d,
          src: t,
          ...k,
          "data-error-image": e || void 0,
        });
      }
      let j =
          typeof i == `number` && typeof a == `number`
            ? { x: i, y: a }
            : void 0,
        M = n && r ? `${n} / ${r}` : void 0;
      return (0, C.jsx)(w, {
        ref: d,
        src: g,
        parsed: A,
        onSourceChange: _,
        fittingType: t,
        focalPoint: j,
        quality: o,
        aspectRatio: M,
        ...k,
      });
    },
  );
E.displayName = `Image`;
var D = {
  clay: `text-clay`,
  gold: `text-saffron`,
  cream: `text-cream/75`,
  forest: `text-forest`,
};
function O({ className: e }) {
  return (0, C.jsxs)(`svg`, {
    viewBox: `0 0 24 24`,
    className: r(`h-3 w-3 shrink-0`, e),
    "aria-hidden": `true`,
    fill: `currentColor`,
    children: [
      (0, C.jsx)(`rect`, { x: `5.5`, y: `5.5`, width: `13`, height: `13` }),
      (0, C.jsx)(`rect`, {
        x: `5.5`,
        y: `5.5`,
        width: `13`,
        height: `13`,
        transform: `rotate(45 12 12)`,
      }),
    ],
  });
}
function k({ className: e }) {
  return (0, C.jsxs)(`svg`, {
    viewBox: `0 0 24 24`,
    className: r(`h-3.5 w-3.5 shrink-0`, e),
    "aria-hidden": `true`,
    fill: `currentColor`,
    children: [
      (0, C.jsx)(`path`, {
        d: `M15.6 2.6a9.4 9.4 0 1 0 0 18.8A7.6 7.6 0 0 1 15.6 2.6Z`,
      }),
      (0, C.jsx)(`path`, {
        d: `M19.4 7.2l.7 1.6 1.7.6-1.7.7-.7 1.6-.7-1.6-1.7-.7 1.7-.6Z`,
      }),
    ],
  });
}
function A({
  children: e,
  className: t,
  tone: n = `clay`,
  ornament: i = `star`,
}) {
  return (0, C.jsxs)(`p`, {
    className: r(`label flex flex-wrap items-center gap-2`, D[n] || D.clay, t),
    children: [
      i === `crescent` ? (0, C.jsx)(k, {}) : (0, C.jsx)(O, {}),
      (0, C.jsx)(`span`, { children: e }),
      i === `crescent` ? null : (0, C.jsx)(O, { className: `opacity-60` }),
    ],
  });
}
function j({ children: e, className: t, delay: n = 0, as: i = `div` }) {
  let a = (0, s.useRef)(null),
    [o, c] = (0, s.useState)(!1);
  return (
    (0, s.useEffect)(() => {
      let e = a.current;
      if (!e) return;
      if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
        c(!0);
        return;
      }
      let t = new IntersectionObserver(
        (e) => {
          e.forEach((e) => {
            e.isIntersecting && (c(!0), t.disconnect());
          });
        },
        { threshold: 0.1, rootMargin: `0px 0px -60px 0px` },
      );
      return (t.observe(e), () => t.disconnect());
    }, []),
    (0, C.jsx)(i, {
      ref: a,
      style: { transitionDelay: `${n}ms` },
      className: r(
        `transition-[opacity,transform] duration-[900ms] ease-out will-change-transform`,
        o ? `translate-y-0 opacity-100` : `translate-y-5 opacity-0`,
        t,
      ),
      children: e,
    })
  );
}
function M({ text: e, note: t, source: n, tone: i = `light`, className: o }) {
  let s = i === `dark`;
  return (0, C.jsxs)(`figure`, {
    className: r(
      `relative isolate overflow-hidden rounded-[24px] p-6 sm:p-8`,
      s ? `bg-forest text-cream` : `bg-cream text-ink`,
      o,
    ),
    children: [
      (0, C.jsx)(a, {
        className: r(
          `pointer-events-none absolute inset-0 -z-10`,
          s ? `text-saffron` : `text-forest`,
        ),
        opacity: s ? 0.12 : 0.07,
      }),
      (0, C.jsxs)(`blockquote`, {
        className: `font-heading text-[clamp(1.15rem,2.1vw,1.5rem)] leading-snug`,
        children: [
          (0, C.jsx)(`span`, { className: `mr-1 text-saffron`, children: `“` }),
          e,
          (0, C.jsx)(`span`, {
            className: `ml-0.5 text-saffron`,
            children: `”`,
          }),
        ],
      }),
      t &&
        (0, C.jsx)(`p`, {
          className: r(
            `mt-3 font-body text-[13.5px] leading-relaxed`,
            s ? `text-cream/70` : `text-ink/60`,
          ),
          children: t,
        }),
      (0, C.jsx)(`figcaption`, {
        className: r(
          `mt-4 label text-[10px]`,
          s ? `text-saffron` : `text-clay`,
        ),
        children: n,
      }),
    ],
  });
}
export { o as a, E as i, j as n, A as r, M as t };
