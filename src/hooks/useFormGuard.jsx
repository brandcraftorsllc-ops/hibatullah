import { useCallback, useRef } from 'react';

/**
 * Spam protection for public forms: a hidden honeypot input (bots fill it,
 * people never see it) plus the time the form was first rendered.
 * Usage: const { honeypot, guard } = useFormGuard(); render {honeypot} inside
 * the <form>, pass guard() as the options of submitForm().
 */
export default function useFormGuard() {
  const startedAt = useRef(Date.now());
  const hpRef = useRef(null);
  const guard = useCallback(() => ({ startedAt: startedAt.current, honeypot: hpRef.current?.value || '' }), []);
  const honeypot = (
    <div className="hp-field" aria-hidden="true">
      <label>
        Website
        <input ref={hpRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
  return { honeypot, guard };
}
