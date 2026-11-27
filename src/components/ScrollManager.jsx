import { useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Scroll behaviour on navigation:
 *  - "/#give" style links smooth-scroll to the anchor (retrying until the
 *    target page has rendered it);
 *  - new pages start at the top; back/forward keeps the browser's position.
 * Keyed on location.key, so clicking the same anchor twice scrolls again.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const navType = useNavigationType();

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      let tries = 0;
      let timer;
      const attempt = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries++ < 20) {
          timer = setTimeout(attempt, 50);
        }
      };
      attempt();
      return () => clearTimeout(timer);
    }
    if (navType !== 'POP') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    return undefined;
  }, [pathname, hash, key, navType]);

  return null;
}
