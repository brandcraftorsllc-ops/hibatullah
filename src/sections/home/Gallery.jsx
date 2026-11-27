import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Img from '../../components/Img.jsx';
import Icon from '../../components/Icon.jsx';
import Eyebrow from '../../components/Eyebrow.jsx';
import Modal from '../../components/Modal.jsx';
import ScrollReveal from '../../components/ScrollReveal.jsx';
import { gallery, site } from '../../data/site.js';

/** "Life at Hibatullah" masonry gallery with a click-to-enlarge lightbox. */
export default function Gallery() {
  const [active, setActive] = useState(null);
  const last = useRef(null);
  if (active) last.current = active;
  const shown = active || last.current;
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="life" className="gallery section--anchor bg-cream pad-lg">
      <div className="wrap">
        <ScrollReveal className="section-head">
          <div className="gallery__intro">
            <Eyebrow tone="clay">Our days</Eyebrow>
            <h2 className="h-section">
              Life <em>at Hibatullah.</em>
            </h2>
            <p className="gallery__lead">
              Ordinary days, quietly full: lessons, meals, prayer, play. We photograph our children with care, never showing a face without consent.
            </p>
          </div>
          <Link to="/sponsor-an-orphan" className="btn-saffron">
            <Icon name="heart" className="i-4" />
            Sponsor a child for ${site.sponsorPrice}/month
          </Link>
        </ScrollReveal>

        <div className="gallery__masonry">
          {gallery.map((item) => (
            <button
              key={item.caption}
              type="button"
              onClick={() => setActive(item)}
              className="gallery__item arch"
              style={{ aspectRatio: item.aspect }}
              aria-label={`Open photo: ${item.caption}`}
            >
              <Img name={item.image} alt={item.alt} className="img--fill gallery__img" sizes="(min-width: 1024px) 400px, 50vw" />
              <span className="gallery__shade" />
              <span className="gallery__caption">{item.caption}</span>
            </button>
          ))}
        </div>
      </div>

      <Modal
        open={!!active}
        onClose={close}
        label={shown?.caption}
        as="figure"
        className="lightbox"
        overlayClass="modal--lightbox"
        backdropClass="modal__backdrop--lightbox"
        showClose={false}
        exitMs={250}
      >
        {shown && (
          <>
            <div className="lightbox__frame">
              <Img name={shown.image} alt={shown.alt} className="lightbox__img" fit="contain" sizes="(min-width: 800px) 768px, 100vw" />
              <figcaption className="lightbox__caption">
                <span className="lightbox__title">{shown.caption}</span>
                <span className="lightbox__brand">Hibatullah Orphanage</span>
              </figcaption>
            </div>
            <button type="button" onClick={close} aria-label="Close photo" className="lightbox__close">
              <Icon name="x" className="i-5" />
            </button>
          </>
        )}
      </Modal>
    </section>
  );
}
