function StarMark({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`eyebrow__star ${className}`} aria-hidden="true" fill="currentColor">
      <rect x="5.5" y="5.5" width="13" height="13" />
      <rect x="5.5" y="5.5" width="13" height="13" transform="rotate(45 12 12)" />
    </svg>
  );
}

/** Small uppercase section label framed by eight-point stars. light: for navy/blue backgrounds. */
export default function Eyebrow({ children, light = false, center = false, className = '' }) {
  return (
    <p className={`label eyebrow${light ? ' eyebrow--light' : ''}${center ? ' eyebrow--center' : ''} ${className}`}>
      <StarMark />
      <span>{children}</span>
      <StarMark className="eyebrow__star--dim" />
    </p>
  );
}
