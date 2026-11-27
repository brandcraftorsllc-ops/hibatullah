import { useId } from 'react';

/**
 * Tiled Islamic geometric pattern drawn in currentColor.
 * variant "star" (eight-point star) or "lattice" (diamond lattice).
 */
export default function Pattern({ className = '', opacity = 0.08, scale = 96, variant = 'star' }) {
  const id = 'arabesque-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const n = scale;
  const s = n / 2;
  return (
    <svg className={`pattern ${className}`} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={id} width={n} height={n} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.8" opacity={opacity}>
            {variant === 'star' ? (
              <>
                <rect x={n * 0.24} y={n * 0.24} width={n * 0.52} height={n * 0.52} />
                <rect x={n * 0.24} y={n * 0.24} width={n * 0.52} height={n * 0.52} transform={`rotate(45 ${s} ${s})`} />
                <circle cx={s} cy={s} r={n * 0.055} />
                <circle cx={s} cy={s} r={n * 0.2} opacity={0.6} />
              </>
            ) : (
              <>
                <path d={`M0 ${s} L${s} 0 L${n} ${s} L${s} ${n} Z`} />
                <path d={`M0 0 L${n} ${n} M${n} 0 L0 ${n}`} />
                <circle cx={s} cy={s} r={n * 0.17} />
                <path d={`M${s} ${n * 0.08} Q${n * 0.08} ${s} ${s} ${n * 0.92} Q${n * 0.92} ${s} ${s} ${n * 0.08} Z`} />
              </>
            )}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Girih-style pattern used behind the transparency section. */
export function GirihPattern({ className = '', opacity = 0.14, scale = 76 }) {
  const id = 'girih-' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const n = scale;
  return (
    <svg className={`pattern ${className}`} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={id} width={n} height={n} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="0.7" opacity={opacity}>
            <path d={`M${n / 2} 2 L${n - 2} ${n / 2} L${n / 2} ${n - 2} L2 ${n / 2} Z`} />
            <path d={`M${n * 0.18} ${n * 0.18} H${n * 0.82} V${n * 0.82} H${n * 0.18} Z`} />
            <circle cx={n / 2} cy={n / 2} r={n * 0.11} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
