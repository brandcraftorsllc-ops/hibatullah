import Eyebrow from '../../components/Eyebrow.jsx';
import Icon from '../../components/Icon.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import { testimonials } from '../../data/site.js';

export default function Testimonials() {
  return (
    <section className="testimonials bg-cream" aria-labelledby="testimonials-title">
      <div className="wrap">
        <ScrollReveal className="section-head section-head--tight">
          <div>
            <Eyebrow tone="clay">From our supporters</Eyebrow>
            <h2 id="testimonials-title" className="h-section testimonials__title">
              Words from our <em>community.</em>
            </h2>
          </div>
          <p className="testimonials__aside">Sample quotes for the client to replace with real supporter words.</p>
        </ScrollReveal>
        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.role} delay={i * 90}>
              <figure className="testimonial">
                <Icon name="quote" className="i-6 testimonial__icon" strokeWidth={1.6} />
                <blockquote className="testimonial__quote">{t.quote}</blockquote>
                <figcaption className="testimonial__caption">
                  <div>
                    <p className="testimonial__name">{t.name}</p>
                    <p className="testimonial__role">{t.role}</p>
                  </div>
                  <span className="testimonial__tag">Sample</span>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
