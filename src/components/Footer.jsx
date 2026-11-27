import { useCallback, useState } from 'react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import Pattern from './Pattern.jsx';
import Bismillah from './Bismillah.jsx';
import AppLink from './AppLink.jsx';
import PolicyModal from './PolicyModal.jsx';
import { useDonation } from '../context/DonationContext.jsx';
import { footerAbout, footerGive, site, socials } from '../data/site.js';
import '../styles/footer.css';

export default function Footer() {
  const [policy, setPolicy] = useState(null);
  const closePolicy = useCallback(() => setPolicy(null), []);
  const { openDonation } = useDonation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__rule" />
      <Pattern className="bg-layer site-footer__pattern" opacity={0.09} variant="lattice" />
      <div className="wrap site-footer__inner">
        <div className="site-footer__bismillah">
          <Bismillah className="site-footer__arabic" />
          <p className="site-footer__translation">In the name of Allah, the Most Gracious, the Most Merciful</p>
          <div className="site-footer__divider" />
        </div>

        <div className="site-footer__grid">
          <div>
            <Logo tone="cream" markSize={34} />
            <p className="site-footer__tagline">{site.tagline}</p>
            <div className="site-footer__socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener" aria-label={s.label} className="site-footer__social">
                  <Icon name={s.icon} className="i-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="label site-footer__heading">Give</p>
            <ul className="site-footer__list stack-2-5">
              {footerGive.map((item) => (
                <li key={item.label}>
                  {item.action === 'donate' ? (
                    <button type="button" onClick={() => openDonation()} className="site-footer__link">
                      {item.label}
                    </button>
                  ) : (
                    <AppLink to={item.to} hash={item.hash} className="site-footer__link">
                      {item.label}
                    </AppLink>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label site-footer__heading">About</p>
            <ul className="site-footer__list stack-2-5">
              {footerAbout.map((item) => (
                <li key={item.label}>
                  <AppLink to={item.to} hash={item.hash} className="site-footer__link">
                    {item.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label site-footer__heading">Contact</p>
            <ul className="site-footer__list site-footer__contact stack-2-5">
              <li>{site.contactName}</li>
              <li>
                <a href={site.emailHref} className="site-footer__email">{site.email}</a>
              </li>
              <li>{site.location}</li>
            </ul>
            <a href={site.phoneHref} className="site-footer__phone">
              <Icon name="phone" className="i-4" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__reg">
            {site.name} · {site.registration}
          </p>
          <div className="site-footer__legal">
            <span>© {year} Hibatullah Orphanage</span>
            <button type="button" onClick={() => setPolicy('privacy')} className="site-footer__legal-btn">
              Privacy
            </button>
            <button type="button" onClick={() => setPolicy('policy')} className="site-footer__legal-btn">
              Donation Policy
            </button>
          </div>
        </div>
      </div>
      <PolicyModal kind={policy} onClose={closePolicy} />
    </footer>
  );
}
