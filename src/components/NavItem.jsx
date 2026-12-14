import AppLink from './AppLink.jsx';
import DonateLink from './DonateLink.jsx';

/** Renders a site nav entry (route/hash or Stripe donate). */
export default function NavItem({ item, className, onClick }) {
  if (item.donate) {
    return (
      <DonateLink className={className} onClick={onClick}>
        {item.label}
      </DonateLink>
    );
  }
  return (
    <AppLink to={item.to} hash={item.hash} className={className} onClick={onClick}>
      {item.label}
    </AppLink>
  );
}
