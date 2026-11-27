import { useId } from 'react';

/** Glowing hanging lantern illustration. */
export default function Lantern({ className = '', glow = 0.55, animated = true }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <div className={`lantern ${className}`} aria-hidden="true">
      <div
        className={`lantern__glow${animated ? ' is-animated' : ''}`}
        style={{
          opacity: glow,
          background:
            'radial-gradient(closest-side, rgba(255,209,140,0.95), rgba(232,163,61,0.45) 55%, rgba(232,163,61,0) 100%)',
        }}
      />
      <svg viewBox="0 0 160 280" className="lantern__svg">
        <defs>
          <linearGradient id={`body-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F7CE8B" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#E8A33D" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#B5653F" stopOpacity="0.22" />
          </linearGradient>
          <radialGradient id={`flame-${id}`}>
            <stop offset="0%" stopColor="#FFF6DF" />
            <stop offset="55%" stopColor="#FFD79A" />
            <stop offset="100%" stopColor="#E8A33D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M80 2v34" stroke="#E8A33D" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="1 6" />
        <path d="M56 44h48l-7 15H63l-7-15Z" fill="#0F5E4B" fillOpacity="0.55" stroke="#E8A33D" strokeWidth="1.4" />
        <rect x="60" y="60" width="40" height="6" rx="3" fill="#E8A33D" fillOpacity="0.8" />
        <path d="M52 68h56v94c0 24-12.5 38-28 38s-28-14-28-38V68Z" fill={`url(#body-${id})`} stroke="#E8A33D" strokeWidth="1.6" />
        <path d="M80 96c15 11 23 23 23 35 0 17-10 29-23 29s-23-12-23-29c0-12 8-24 23-35Z" fill={`url(#flame-${id})`} opacity="0.95" />
        <ellipse cx="80" cy="140" rx="9" ry="15" fill="#FFF3D6" />
        <path d="M52 110h56M52 150h56" stroke="#E8A33D" strokeWidth="0.9" strokeOpacity="0.55" />
        <path d="M66 200h28l-5 11H71l-5-11Z" fill="#0F5E4B" fillOpacity="0.55" stroke="#E8A33D" strokeWidth="1.3" />
        <circle cx="80" cy="218" r="4.5" fill="#E8A33D" />
      </svg>
    </div>
  );
}
