import { useId, useLayoutEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal.jsx';
import Icon from './Icon.jsx';
import Pattern from './Pattern.jsx';
import '../styles/sections.css';
import '../styles/faq.css';

function FaqItem({ item, open, onToggle, id }) {
  const panelRef = useRef(null);
  const [height, setHeight] = useState(open ? 'auto' : 0);
  const first = useRef(true);

  // Animate height 0 <-> content height (0.2s ease-out), like the reference accordion.
  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const full = el.scrollHeight;
    if (open) {
      setHeight(full);
      const t = setTimeout(() => setHeight('auto'), 200);
      return () => clearTimeout(t);
    }
    setHeight(full);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setHeight(0)));
    return () => cancelAnimationFrame(r);
  }, [open]);

  return (
    <div className={`faq__item${open ? ' is-open' : ''}`}>
      <h3 className="faq__heading">
        <button
          type="button"
          id={`${id}-trigger`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="faq__trigger"
        >
          {item.q}
          <Icon name="chevronDown" className="faq__chevron" />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        ref={panelRef}
        inert={open ? undefined : true}
        className="faq__panel"
        style={{ height }}
      >
        <div className="faq__answer">{item.a}</div>
      </div>
    </div>
  );
}

/** FAQ accordion (single item open, collapsible). */
export default function FaqSection({
  id = 'faq',
  label = 'Questions',
  title = (
    <>
      Frequently Asked <em>Questions</em>
    </>
  ),
  items,
  className = 'sec--pale',
}) {
  const [openIndex, setOpenIndex] = useState(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <section id={id} className={`faq sec section--anchor ${className}`}>
      <Pattern className="bg-layer bg-layer--back" opacity={0.12} variant="lattice" />
      <div className="wrap wrap--3xl">
        <ScrollReveal as="header" className="sh sh--center faq__head">
          <p className="sh__eyebrow">{label}</p>
          <h2 className="sh__title">{title}</h2>
        </ScrollReveal>
        <ScrollReveal delay={100} className="faq__list">
          {items.map((item, i) => (
            <FaqItem
              key={item.q}
              id={`faq-${uid}-${i}`}
              item={item}
              open={openIndex === i}
              onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
            />
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
