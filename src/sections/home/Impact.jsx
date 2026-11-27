import { useEffect, useState } from 'react';
import { GirihPattern } from '../../components/Pattern.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import useInViewOnce from '../../hooks/useInViewOnce.js';
import { allocation, site, stats } from '../../data/site.js';

const R = 78;
const CIRC = 2 * Math.PI * R;

/** Animated donut of how gifts are allocated. */
function AllocationDonut() {
  const [ref, drawn] = useInViewOnce(0.3);
  let offset = 0;
  return (
    <div ref={ref} className="donut">
      <svg viewBox="0 0 200 200" className="donut__svg" role="img" aria-label="Allocation of gifts">
        <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(42,38,34,0.08)" strokeWidth="15" />
        {allocation.map((seg, i) => {
          const len = (seg.value / 100) * CIRC;
          const el = (
            <circle
              key={seg.label}
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke={seg.color}
              strokeWidth="15"
              strokeDasharray={drawn ? `${len} ${CIRC}` : `0 ${CIRC}`}
              strokeDashoffset={-offset}
              style={{ transition: 'stroke-dasharray 900ms ease-out', transitionDelay: `${i * 140}ms` }}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="donut__center">
        <span className="donut__value">100%</span>
        <span className="donut__label">to the children</span>
      </div>
    </div>
  );
}

/** Stat that counts up when numeric; placeholders like "[number]" render as tokens. */
function StatCounter({ value, label }) {
  const numeric = /^\d+$/.test(String(value));
  const target = numeric ? Number(value) : 0;
  const [ref, inView] = useInViewOnce(0.4);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!numeric || !inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1700);
      setN(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [numeric, inView, target]);

  return (
    <div ref={ref}>
      <p className="stat__value">
        {numeric ? n.toLocaleString('en-US') : <span className="token stat__token">{value}</span>}
      </p>
      <p className="stat__label">{label}</p>
    </div>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="impact section--isolate section--anchor bg-sand pad-lg">
      <GirihPattern className="bg-layer impact__pattern" opacity={0.07} />
      <div className="wrap impact__grid">
        <ScrollReveal>
          <Eyebrow tone="clay">Transparency</Eyebrow>
          <h2 className="h-section impact__title">
            Where <em>your gift goes.</em>
          </h2>
          <p className="impact__lead">
            A simple breakdown of how each gift is used. These shares are a sample allocation and will be replaced with our published report figures.
          </p>
          <div className="impact__chart">
            <AllocationDonut />
            <ul className="impact__legend">
              {allocation.map((seg) => (
                <li key={seg.label} className="impact__legend-item">
                  <span className="impact__swatch" style={{ backgroundColor: seg.color }} />
                  <span className="impact__legend-label">{seg.label}</span>
                  <span className="impact__legend-value">
                    <span className="token">{seg.value}%</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120} className="impact__side">
          <div className="impact__stats">
            {stats.map((s) => (
              <div key={s.label} className="impact__stat">
                <StatCounter value={s.value} label={s.label} />
              </div>
            ))}
          </div>
          <p className="impact__note">
            We share updates and reports with our supporters, and we're happy to answer any question about how gifts are used.
          </p>
          <a href={`mailto:${site.email}?subject=Impact%20report%20request`} className="btn-outline impact__reports">
            View Reports
          </a>
          <p className="impact__fine">Reports are sent by email on request.</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
