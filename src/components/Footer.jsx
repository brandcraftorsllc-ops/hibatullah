import { useCallback, useState } from 'react';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import Pattern from './Pattern.jsx';
import Bismillah from './Bismillah.jsx';
import AppLink from './AppLink.jsx';
import DonateLink from './DonateLink.jsx';
import PolicyModal from './PolicyModal.jsx';
import { programs } from '../data/programs.js';
import { footerAbout, footerGive, site } from '../data/site.js';
import '../styles/footer.css';

export default function Footer() {
  const [policy, setPolicy] = useState(null);
  const closePolicy = useCallback(() => setPolicy(null), []);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Pattern className="bg-layer pattern--on-dark" opacity={0.08} variant="lattice" />
      <div className="wrap site-footer__inner">
        <div className="site-footer__grid">
          <div>
            <Logo tone="white" markSize={36} />
            <p className="site-footer__tagline">
              {site.tagline} Caring for orphaned children in {site.locationShort}.
            </p>
          </div>

          <div>
            <p className="label site-footer__heading">Give</p>
            <ul className="site-footer__list stack-2-5">
              {footerGive.map((item) => (
                <li key={item.label}>
                  {item.zeffy ? (
                    <DonateLink className="site-footer__link">{item.label}</DonateLink>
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
            <p className="label site-footer__heading">Madrasa</p>
            <ul className="site-footer__list stack-2-5">
              {programs.map((program) => (
                <li key={program.slug}>
                  <AppLink to={`/education/${program.slug}`} className="site-footer__link">
                    {program.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label site-footer__heading">Contact</p>
            <ul className="site-footer__list stack-2-5">
              <li className="site-footer__plain">{site.contactName}</li>
              <li>
                <a href={site.phoneHref} className="site-footer__link site-footer__contact">
                  <Icon name="phone" className="i-4" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="site-footer__link site-footer__contact site-footer__email">
                  <Icon name="mail" className="i-4" />
                  {site.email}
                </a>
              </li>
              <li className="site-footer__plain site-footer__contact">
                <Icon name="mapPin" className="i-4" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__charity">
          <p className="site-footer__status">
            <Icon name="badgeCheck" className="i-5" />
            {site.name} is a U.S. {site.status} · EIN {site.ein} · Donations are tax-deductible to the extent allowed by law.
          </p>
          <p className="site-footer__base">U.S. nonprofit based in {site.usBase}.</p>
        </div>

        <div className="site-footer__bottom">
          <span>© {year} {site.name}</span>
          <Bismillah className="site-footer__arabic" />
          <div className="site-footer__legal">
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
