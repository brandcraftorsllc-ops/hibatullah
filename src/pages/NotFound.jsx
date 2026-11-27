import { Link, useNavigate } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

/** 404 page (same copy and actions as the reference's not-found screen). */
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <Seo path={null} />
      <div className="not-found">
        <h1 className="not-found__code">404</h1>
        <p className="not-found__text">The page you are looking for does not exist.</p>
        <div className="not-found__actions">
          <button type="button" className="not-found__btn not-found__btn--outline" onClick={() => navigate(-1)}>
            Go back
          </button>
          <Link to="/" className="not-found__btn">
            Start over
          </Link>
        </div>
      </div>
    </>
  );
}
