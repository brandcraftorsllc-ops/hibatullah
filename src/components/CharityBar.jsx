import Icon from './Icon.jsx';
import { site } from '../data/site.js';

/** Always-visible trust line directly under the navigation. */
export default function CharityBar() {
  return (
    <div className="charity-bar">
      <p className="wrap charity-bar__text">
        <Icon name="badgeCheck" className="charity-bar__icon" />
        <span>U.S. 501(c)(3) Charity</span>
        <span className="charity-bar__dot" aria-hidden="true">·</span>
        <span>Tax-Deductible</span>
        <span className="charity-bar__dot" aria-hidden="true">·</span>
        <span>EIN {site.ein}</span>
      </p>
    </div>
  );
}
