import { Link, useNavigate } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

/** 404 page (rendered without the site chrome). */
export default function NotFound() {
  const navigate = useNavigate();
  return (
    <>
      <Seo path={null} />
      <div className="not-found">
        <h1 className="not-found__code">404</h1>
        <p>The page you are looking for does not exist.</p>
        <div className="not-found__actions">
          <button type="button" className="btn btn--secondary" onClick={() => navigate(-1)}>
            Go back
          </button>
          <Link to="/" className="btn btn--primary">
            Go to the home page
          </Link>
        </div>
      </div>
    </>
  );
}
