import { i as e, l as t, r as n, t as r } from "./utils-CIrwtwMh.js";
var i = t(e(), 1),
  a = (0, i.createContext)(null);
function o() {
  let e = (0, i.useContext)(a);
  if (!e) throw Error(`useDonation must be used inside DonationProvider`);
  return e;
}
var s = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  c = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  l = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  u = (0, i.forwardRef)(
    (
      {
        color: e = `currentColor`,
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: r,
        className: a = ``,
        children: o,
        iconNode: s,
        ...u
      },
      d,
    ) =>
      (0, i.createElement)(
        `svg`,
        {
          ref: d,
          ...l,
          width: t,
          height: t,
          stroke: e,
          strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
          className: c(`lucide`, a),
          ...u,
        },
        [
          ...s.map(([e, t]) => (0, i.createElement)(e, t)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      ),
  ),
  d = (e, t) => {
    let n = (0, i.forwardRef)(({ className: n, ...r }, a) =>
      (0, i.createElement)(u, {
        ref: a,
        iconNode: t,
        className: c(`lucide-${s(e)}`, n),
        ...r,
      }),
    );
    return ((n.displayName = `${e}`), n);
  },
  f = d(`Phone`, [
    [
      `path`,
      {
        d: `M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`,
        key: `foiqr5`,
      },
    ],
  ]),
  p = {
    name: `Hibatullah Orphanage`,
    tagline: `Every child is a gift.`,
    contactName: `Shahnewaz Hossain`,
    phoneDisplay: `(312) 622-0383`,
    phoneHref: `tel:+13126220383`,
    email: `shahnewazh6@gmail.com`,
    emailHref: `mailto:shahnewazh6@gmail.com`,
    location: `Chicago, Illinois, USA`,
    city: `Chicago, Illinois`,
    childrenInCare: `[number]`,
    registration: `Nonprofit details available on request`,
    sponsorPrice: `[XX]`,
  },
  m = {
    hero: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/820a4b33098592da87ace84f511b1bfc_generated_4ca36841.png`,
    writing: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/6e4a5891a06357a3f6e342a094a42801_generated_0eb85128.png`,
    meal: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/336901bb2d898edce5ffbb5e1df13a67_generated_d81b5c69.png`,
    quran: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/1622e4f1700a14f309b7e6c9126c4057_generated_3e1d2cb4.png`,
    football: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/b8d4b70385d247dbeee48543a8c32a94_generated_7f5c508d.png`,
    hands: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/0e754dfdc3373a97c56f439a70dcbcda_generated_7d9ed6c4.png`,
    dorm: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/58aa8dc42b36e03ef007274c507300af_generated_c513551c.png`,
    shoes: `https://media.base44.com/images/public/6b04bd32d7100ba897121926/afef09ba32462df4f931c4b14eca8192_generated_d448b1f1.png`,
  },
  h = [
    { label: `About`, to: `/about` },
    { label: `Sponsor an Orphan`, to: `/sponsor-an-orphan` },
    { label: `Ways to Give`, to: `/`, hash: `give` },
    { label: `Our Impact`, to: `/`, hash: `impact` },
    { label: `Volunteer`, to: `/`, hash: `volunteer` },
    { label: `Contact`, to: `/`, hash: `contact` },
  ],
  g = [
    `General Sadaqah`,
    `Zakat`,
    `Orphan Sponsorship`,
    `Food`,
    `Education`,
    `Building Fund`,
  ],
  _ = [25, 50, 100, 250],
  v = {
    25: `feeds a child for a week`,
    50: `provides daily meals and schooling`,
    100: `covers school supplies and clothing`,
    250: `covers a month of food, care and healthcare`,
  },
  y = {
    25: `Feeds a child for a week`,
    50: `Meals & schooling`,
    100: `Supplies & clothing`,
    250: `A month of care`,
  };
function b(e) {
  return v[e] || `goes directly to the children in our care`;
}
function x(e) {
  return y[e] || `For the children`;
}
var S = `May Allah accept from you and multiply your reward.`,
  C = [`100% Zakat Policy`, `Secure Payment`, `Receipts for Tax Purposes`],
  w = `Even $10 a month changes a child's life.`,
  T = {
    sponsor: {
      text: `I and the one who sponsors an orphan will be in Paradise like this.`,
      note: `The Prophet ﷺ held up his index and middle fingers, keeping them slightly apart.`,
      source: `Sahih al-Bukhari 5304`,
    },
    feeding: {
      text: `And they give food, in spite of love for it, to the needy, the orphan and the captive.`,
      source: `Quran 76:8`,
    },
    care: {
      text: `So as for the orphan, do not oppress him.`,
      source: `Quran 93:9`,
    },
  },
  E = [
    {
      name: `Amanah`,
      meaning: `Trust`,
      line: `Every gift and every child is held in trust, and we answer for both.`,
      icon: `shield`,
    },
    {
      name: `Rahmah`,
      meaning: `Mercy`,
      line: `We care for each child the way a family would, with patience and tenderness.`,
      icon: `heart`,
    },
    {
      name: `Ilm`,
      meaning: `Knowledge`,
      line: `School and Islamic learning open the future for every child in our home.`,
      icon: `book`,
    },
    {
      name: `Ihsan`,
      meaning: `Excellence`,
      line: `Clean rooms, warm meals and careful teaching, done to the best of our ability.`,
      icon: `sparkle`,
    },
    {
      name: `Sadaqah`,
      meaning: `Charity`,
      line: `We give freely, and we invite others to share in that giving.`,
      icon: `hand`,
    },
  ],
  D = [
    {
      title: `Meals`,
      line: `Three warm meals a day, eaten together as a family.`,
    },
    {
      title: `Islamic studies`,
      line: `Quran, Arabic and daily practice with a patient teacher.`,
    },
    {
      title: `School support`,
      line: `Lessons, homework help, books and everything a school day needs.`,
    },
    {
      title: `Healthcare`,
      line: `Check-ups, medicine and care whenever a child falls ill.`,
    },
    {
      title: `A safe home`,
      line: `Clean rooms, a quiet place to sleep and adults who are always near.`,
    },
  ],
  O = [
    {
      title: `Meals`,
      line: `Three nutritious meals a day, every day of the year.`,
    },
    {
      title: `Islamic education`,
      line: `Quran, Arabic and daily practice with a patient teacher.`,
    },
    {
      title: `School fees & supplies`,
      line: `Tuition, uniform, books and everything a school day needs.`,
    },
    {
      title: `Clothing`,
      line: `Clean, modest clothing for school, Eid and everyday.`,
    },
    {
      title: `Healthcare`,
      line: `Check-ups, medicine and care when a child falls ill.`,
    },
  ],
  k = [
    {
      title: `Choose your sponsorship`,
      line: `Pick one child, two children, or an amount that suits you.`,
    },
    {
      title: `Receive updates`,
      line: `We share news of their progress, school and health with you.`,
    },
    {
      title: `Watch them grow`,
      line: `Follow their year, from first term to the next milestone.`,
    },
  ],
  A = [
    {
      title: `Cancel anytime`,
      line: `No notice period and no penalty. Just tell us.`,
    },
    {
      title: `Secure payment`,
      line: `Gifts are handled through a secure checkout.`,
    },
    {
      title: `Regular updates and reports`,
      line: `News of your child and a clear account of how gifts are used.`,
    },
  ],
  j = [
    {
      q: `Is my donation Zakat eligible?`,
      a: `Zakat can be given through our Zakat fund, which is kept for the children's food, schooling and care. Choose “Zakat” in the donation form, or call us and we will guide you.`,
    },
    {
      q: `Is my donation tax deductible?`,
      a: `We issue a receipt for every gift. Whether it can be claimed as a tax deduction depends on our registration status, which we are confirming. Please contact us before you file.`,
    },
    {
      q: `How do I know where my money goes?`,
      a: `Every gift is recorded against a fund, and the “Where your gift goes” section shows how funds are split. Ask us at any time for the latest figures.`,
    },
    {
      q: `Can I sponsor more than one child?`,
      a: `Yes. Choose two children on the sponsorship form, or set a custom monthly amount and we will match it to as many children as it covers.`,
    },
  ],
  M = [
    {
      q: `When does my sponsorship start?`,
      a: `As soon as we receive your details we will confirm by email or phone and agree the monthly arrangement with you.`,
    },
    {
      q: `Can I cancel my sponsorship?`,
      a: `Yes, at any time. There is no notice period and no penalty. A short email or call is enough.`,
    },
    {
      q: `Will I hear about the child I sponsor?`,
      a: `You will receive regular updates on their progress, school results and wellbeing, with photographs that protect their privacy.`,
    },
    {
      q: `Is my sponsorship Zakat eligible?`,
      a: `Sponsorship can be given from your Zakat. Tell us when you sign up and we will record it as Zakat.`,
    },
    {
      q: `Can I sponsor more than one child?`,
      a: `Yes. Choose two children, or a custom amount, and we will match your gift to the children who need it.`,
    },
  ],
  N = [
    {
      quote: `Knowing a child is fed, taught and cared for every month is the most peaceful part of my giving.`,
      name: `Sample supporter`,
      role: `Monthly sponsor`,
    },
    {
      quote: `The updates are simple and honest. I can see exactly what my gift is doing, and that matters to me.`,
      name: `Sample supporter`,
      role: `Zakat donor`,
    },
    {
      quote: `We give as a family, and our children now look forward to the sponsorship news each month.`,
      name: `Sample supporter`,
      role: `Community supporter`,
    },
  ],
  P = [
    {
      id: `zakat`,
      fund: `Zakat`,
      title: `Zakat`,
      line: `Fulfill your obligation and support orphans in need.`,
      image: m.quran,
      alt: `A child's hands resting on an open Quran at a wooden stand, in soft light`,
      size: `large`,
      price: null,
    },
    {
      id: `building`,
      fund: `Building Fund`,
      title: `Sadaqah Jariyah`,
      subtitle: `Building Fund`,
      line: `Ongoing reward through rooms, classrooms and a safe home.`,
      image: m.dorm,
      alt: `A simple, clean dormitory with neatly made beds`,
      size: `medium`,
      price: null,
    },
    {
      id: `food`,
      fund: `Food`,
      title: `Food for a Month`,
      line: `feeds a child for a month.`,
      image: m.meal,
      alt: `Children sharing a meal on a woven mat, seen from behind`,
      size: `medium`,
      price: `[XX]`,
    },
    {
      id: `education`,
      fund: `Education`,
      title: `Education`,
      line: `School fees, books and supplies.`,
      image: m.writing,
      alt: `A child's hands writing in a notebook at a wooden desk`,
      size: `small`,
      price: null,
    },
    {
      id: `eid`,
      fund: `General Sadaqah`,
      title: `Eid Gifts`,
      line: `New clothes and joy for every child on Eid.`,
      image: m.shoes,
      alt: `Rows of school bags and shoes lined up neatly at a doorway`,
      size: `small`,
      price: null,
    },
  ],
  F = [
    { label: `Food & Daily Care`, value: 40, color: `#0F5E4B` },
    { label: `Education`, value: 25, color: `#E8A33D` },
    { label: `Housing & Building`, value: 15, color: `#B5653F` },
    { label: `Healthcare`, value: 12, color: `#8FA98F` },
    { label: `Operations`, value: 8, color: `#C9BBA6` },
  ],
  I = [
    { value: p.childrenInCare, label: `Children in our care` },
    { value: `[number]`, label: `Meals served each month` },
    { value: `[number]`, label: `Children in school` },
  ],
  L = [
    {
      image: m.writing,
      alt: `A child's hands writing in a notebook`,
      caption: `Morning lessons`,
    },
    {
      image: m.quran,
      alt: `Hands resting on an open Quran`,
      caption: `Quran class`,
    },
    {
      image: m.meal,
      alt: `Children sharing a meal on a woven mat`,
      caption: `Lunch time`,
    },
    {
      image: m.shoes,
      alt: `School bags and shoes lined up at a doorway`,
      caption: `Bags away, shoes off`,
    },
    {
      image: m.dorm,
      alt: `A tidy dormitory with neatly made beds`,
      caption: `Our dormitory`,
    },
    {
      image: m.hands,
      alt: `A caretaker's hand holding a child's hand`,
      caption: `Never alone`,
    },
  ],
  R = [
    `Fundraise`,
    `Share on social media`,
    `Visit or volunteer`,
    `Professional skills`,
  ],
  z = [
    `Meals`,
    `School fees & supplies`,
    `Islamic studies`,
    `Clothing`,
    `Healthcare`,
  ],
  B = [
    {
      id: `one`,
      label: `One child`,
      price: `$[XX]`,
      per: `/ month`,
      line: `Food, school, clothing and care for one child.`,
      entity: `One child`,
      children: 1,
    },
    {
      id: `two`,
      label: `Two children`,
      price: `$[XX] × 2`,
      per: `/ month`,
      line: `Two children supported side by side.`,
      entity: `Two children`,
      children: 2,
    },
    {
      id: `custom`,
      label: `Custom`,
      price: `Any amount`,
      per: `/ month`,
      line: `Give what you can; we will match it to the children who need it.`,
      entity: `Custom`,
      children: 1,
    },
  ],
  V = n();
function H({
  className: e,
  opacity: t = 0.08,
  scale: n = 96,
  variant: a = `star`,
}) {
  let o = (0, i.useId)().replace(/[^a-zA-Z0-9]/g, ``),
    s = n / 2;
  return (0, V.jsxs)(`svg`, {
    className: r(`block`, e),
    "aria-hidden": `true`,
    width: `100%`,
    height: `100%`,
    children: [
      (0, V.jsx)(`defs`, {
        children: (0, V.jsx)(`pattern`, {
          id: `arabesque-${o}`,
          width: n,
          height: n,
          patternUnits: `userSpaceOnUse`,
          children: (0, V.jsx)(`g`, {
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `0.8`,
            opacity: t,
            children:
              a === `star`
                ? (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsx)(`rect`, {
                        x: n * 0.24,
                        y: n * 0.24,
                        width: n * 0.52,
                        height: n * 0.52,
                      }),
                      (0, V.jsx)(`rect`, {
                        x: n * 0.24,
                        y: n * 0.24,
                        width: n * 0.52,
                        height: n * 0.52,
                        transform: `rotate(45 ${s} ${s})`,
                      }),
                      (0, V.jsx)(`circle`, { cx: s, cy: s, r: n * 0.055 }),
                      (0, V.jsx)(`circle`, {
                        cx: s,
                        cy: s,
                        r: n * 0.2,
                        opacity: 0.6,
                      }),
                    ],
                  })
                : (0, V.jsxs)(V.Fragment, {
                    children: [
                      (0, V.jsx)(`path`, {
                        d: `M0 ${s} L${s} 0 L${n} ${s} L${s} ${n} Z`,
                      }),
                      (0, V.jsx)(`path`, {
                        d: `M0 0 L${n} ${n} M${n} 0 L0 ${n}`,
                      }),
                      (0, V.jsx)(`circle`, { cx: s, cy: s, r: n * 0.17 }),
                      (0, V.jsx)(`path`, {
                        d: `M${s} ${n * 0.08} Q${n * 0.08} ${s} ${s} ${n * 0.92} Q${n * 0.92} ${s} ${s} ${n * 0.08} Z`,
                      }),
                    ],
                  }),
          }),
        }),
      }),
      (0, V.jsx)(`rect`, {
        width: `100%`,
        height: `100%`,
        fill: `url(#arabesque-${o})`,
      }),
    ],
  });
}
function U({ className: e, tone: t = `gold` }) {
  return (0, V.jsx)(`p`, {
    dir: `rtl`,
    lang: `ar`,
    className: r(
      `font-calligraphy leading-[1.85]`,
      t === `gold`
        ? `text-saffron [text-shadow:0_2px_22px_rgba(232,163,61,0.38)]`
        : t === `cream`
          ? `text-cream [text-shadow:0_2px_22px_rgba(255,252,246,0.25)]`
          : `text-forest`,
      e,
    ),
    children: `بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ`,
  });
}
export {
  d as A,
  k as C,
  C as D,
  N as E,
  o as M,
  E as O,
  M as S,
  A as T,
  w as _,
  _ as a,
  T as b,
  D as c,
  g as d,
  L as f,
  b as g,
  m as h,
  x as i,
  a as j,
  f as k,
  S as l,
  R as m,
  H as n,
  I as o,
  P as p,
  F as r,
  z as s,
  U as t,
  j as u,
  h as v,
  B as w,
  O as x,
  p as y,
};
