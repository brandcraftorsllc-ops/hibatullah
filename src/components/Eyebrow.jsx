function StarMark({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`eyebrow__star ${className}`} aria-hidden="true" fill="currentColor">
      <rect x="5.5" y="5.5" width="13" height="13" />
      <rect x="5.5" y="5.5" width="13" height="13" transform="rotate(45 12 12)" />
    </svg>
  );
}

function Crescent() {
  return (
    <svg viewBox="0 0 24 24" className="eyebrow__crescent" aria-hidden="true" fill="currentColor">
      <path d="M15.6 2.6a9.4 9.4 0 1 0 0 18.8A7.6 7.6 0 0 1 15.6 2.6Z" />
      <path d="M19.4 7.2l.7 1.6 1.7.6-1.7.7-.7 1.6-.7-1.6-1.7-.7 1.7-.6Z" />
    </svg>
  );
}

/** Small uppercase section label framed by star (or crescent) ornaments. */
export default function Eyebrow({ children, tone = 'clay', ornament = 'star', center = false, className = '' }) {
  return (
    <p className={`label eyebrow tone-${tone}${center ? ' eyebrow--center' : ''} ${className}`}>
      {ornament === 'crescent' ? <Crescent /> : <StarMark />}
      <span>{children}</span>
      {ornament === 'crescent' ? null : <StarMark className="eyebrow__star--dim" />}
    </p>
  );
}
