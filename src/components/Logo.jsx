/** Lantern mark + wordmark. tone "navy" (on light) or "white" (on dark). */
export default function Logo({ tone = 'navy', markSize = 34, className = '' }) {
  const main = tone === 'white' ? '#FFFFFF' : '#1B365D';
  const sub = tone === 'white' ? 'rgba(255,255,255,0.85)' : '#005A9C';
  return (
    <span className={`logo ${className}`}>
      <span className="logo__mark" style={{ width: markSize, height: markSize }}>
        <svg viewBox="0 0 40 44" width={markSize} height={markSize} fill="none" aria-hidden="true">
          <path d="M20 1.5v3.5" stroke="#60C1E5" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13.5 6.5h13l-2 4h-9l-2-4Z" fill={main} />
          <path d="M12.5 11.5h15v15.5c0 4.6-3.4 7.5-7.5 7.5s-7.5-2.9-7.5-7.5V11.5Z" fill="#60C1E5" stroke={main} strokeWidth="1.1" />
          <path d="M20 15.5l3.6 4.6-3.6 4.6-3.6-4.6 3.6-4.6Z" fill="#FFFFFF" />
          <path d="M16.5 33.5h7" stroke={main} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M20 36v4.5" stroke="#60C1E5" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name" style={{ color: main }}>Hibatullah</span>
        <span className="logo__sub" style={{ color: sub }}>Orphanage</span>
      </span>
    </span>
  );
}
