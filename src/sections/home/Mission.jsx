import Pattern from '../../components/Pattern.jsx';
import Img from '../../components/Img.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import Icon from '../../components/Icon.jsx';
import Quote from '../../components/Quote.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import { missionPillars, quotes } from '../../data/site.js';

export default function Mission() {
  return (
    <section id="mission" className="mission section--isolate section--anchor bg-sand pad-lg">
      <Pattern className="bg-layer bg-layer--back mission__pattern" opacity={0.06} variant="lattice" />
      <div className="wrap mission__grid">
        <ScrollReveal className="mission__media">
          <div className="arch mission__arch">
            <Img name="hands" alt="A caretaker's hand holding a child's hand" className="img--portrait" sizes="(min-width: 1024px) 560px, 100vw" />
            <div className="mission__arch-shade" />
          </div>
          <div className="glass mission__badge">
            <p className="label mission__badge-label">In our care</p>
            <p className="mission__badge-value">
              <span className="token">[number]</span> children
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <Eyebrow tone="clay">Our mission</Eyebrow>
          <h2 className="h-section mission__title">
            A home built on <em>mercy and faith.</em>
          </h2>
          <p className="placeholder-note mission__note">
            Founding story: who started Hibatullah, why, and where. Still to be added.
          </p>
          <p className="mission__text">
            Hibatullah means gift of God, and that is exactly how we treat every child who comes to us. Today we give each one a safe home, daily meals, school, Islamic education and the love of a family.
          </p>
          <div className="mission__pillars">
            {missionPillars.map((p) => (
              <div key={p.label} className="mission__pillar">
                <span className="icon-chip mission__pillar-icon">
                  <Icon name={p.icon} className="i-5" strokeWidth={1.6} />
                </span>
                <span className="mission__pillar-label">{p.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
      <div className="wrap wrap--3xl mission__quote">
        <ScrollReveal>
          <Quote text={quotes.feeding.text} source={quotes.feeding.source} />
        </ScrollReveal>
      </div>
    </section>
  );
}
