import Img from '../../components/Img.jsx';
import Pattern from '../../components/Pattern.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import { useDonation } from '../../context/DonationContext.jsx';
import { giveCards } from '../../data/site.js';

const SIZES = {
  large: '(min-width: 768px) 66vw, 100vw',
  medium: '(min-width: 768px) 33vw, 100vw',
  small: '(min-width: 768px) 50vw, 100vw',
};

/** Bento grid of funds, each opening the checkout pre-set to that fund. */
export default function WaysToGive() {
  const { openDonation } = useDonation();
  return (
    <section id="give" className="give section--anchor bg-cream pad-lg">
      <div className="wrap">
        <ScrollReveal className="section-head">
          <div>
            <Eyebrow tone="clay">Ways to give</Eyebrow>
            <h2 className="h-section">
              Give <em>your way.</em>
            </h2>
          </div>
          <p className="section-head__aside give__aside">
            Every fund below goes to the same children. Choose the one that means most to you.
          </p>
        </ScrollReveal>

        <div className="give__grid">
          {giveCards.map((card, i) => (
            <ScrollReveal key={card.id} delay={i * 90} className={`give-card give-card--${card.size}`}>
              <article className="give-card__inner">
                <Img name={card.image} alt={card.alt} className="img--fill give-card__img" sizes={SIZES[card.size]} />
                <div className="give-card__shade" />
                <span className="give-card__glow" aria-hidden="true" />
                <div className="give-card__body">
                  {card.subtitle && <p className="label give-card__subtitle">{card.subtitle}</p>}
                  <h3 className="give-card__title">{card.title}</h3>
                  <p className="give-card__line">
                    {card.price && <span className="give-card__price">${card.price}</span>}
                    {card.line}
                  </p>
                  <button
                    type="button"
                    onClick={() => openDonation({ fund: card.fund })}
                    className="btn-glass give-card__btn"
                    aria-label={`Give to ${card.title}`}
                  >
                    Give
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120} className="give__banner-wrap">
          <div className="give__banner">
            <Pattern className="bg-layer bg-layer--back give__banner-pattern" opacity={0.14} variant="star" />
            <p className="give__banner-text">Your Zakat and Sadaqah reach orphans directly</p>
            <button type="button" onClick={() => openDonation()} className="btn-saffron give__banner-btn">
              Give Now
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
