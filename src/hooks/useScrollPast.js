import { useEffect, useState } from 'react';

/** True once window.scrollY exceeds the threshold (number or () => number). */
export default function useScrollPast(threshold) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const limit = () => (typeof threshold === 'function' ? threshold() : threshold);
    const onScroll = () => setPast(window.scrollY > limit());
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [threshold]);
  return past;
}
