import { ZEFFY_URL } from '../config.js';

/**
 * Link to the Zeffy donation form. Every Donate / Sponsor / Give button uses this,
 * so the destination is changed in one place (src/config.js).
 */
export default function DonateLink({ children, className = 'btn btn--primary', ...rest }) {
  return (
    <a href={ZEFFY_URL} className={className} rel="noopener" {...rest}>
      {children}
    </a>
  );
}
