import { useEffect, useState } from 'react';

/**
 * Keeps an element mounted long enough to play its exit transition.
 * Returns { mounted, shown }: render while `mounted`, apply the "open"
 * class while `shown`. Replaces framer-motion's AnimatePresence.
 */
export default function usePresence(open, exitMs = 250) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      // Two frames so the initial (closed) styles are painted before transitioning.
      let raf2;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setShown(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), exitMs);
    return () => clearTimeout(t);
  }, [open, exitMs]);

  return { mounted, shown };
}
