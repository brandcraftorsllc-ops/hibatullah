import { Link } from 'react-router-dom';

/** Router link that accepts the { to, hash } pairs used in the nav data. */
export default function AppLink({ to, hash, children, ...rest }) {
  const target = hash ? { pathname: to, hash: `#${hash}` } : to;
  return (
    <Link to={target} {...rest}>
      {children}
    </Link>
  );
}
