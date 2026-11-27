import { useEffect, useRef } from 'react';
import usePresence from '../hooks/usePresence.js';
import useModalBehavior from '../hooks/useModalBehavior.js';
import Icon from './Icon.jsx';
import '../styles/modal.css';

/**
 * Accessible dialog shell with enter/exit transitions.
 * variant: "sheet" (bottom on mobile, centred on sm+) | "center"
 */
export default function Modal({
  open,
  onClose,
  label,
  children,
  className = '',
  backdropClass = '',
  overlayClass = '',
  showClose = true,
  exitMs = 250,
  as: Panel = 'div',
}) {
  const { mounted, shown } = usePresence(open, exitMs);
  const panelRef = useRef(null);
  const lastFocus = useRef(null);
  useModalBehavior(open, onClose);

  // Move focus into the dialog, and restore it on close.
  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      const t = setTimeout(() => panelRef.current?.focus({ preventScroll: true }), 30);
      return () => clearTimeout(t);
    }
    if (lastFocus.current && typeof lastFocus.current.focus === 'function') {
      lastFocus.current.focus({ preventScroll: true });
    }
    return undefined;
  }, [open]);

  if (!mounted) return null;
  return (
    <div className={`modal ${overlayClass}${shown ? ' is-open' : ''}`}>
      <div className={`modal__backdrop ${backdropClass}`} onClick={onClose} aria-hidden="true" />
      <Panel
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`modal__panel ${className}`}
      >
        {showClose && (
          <button type="button" onClick={onClose} aria-label="Close" className="modal__close">
            <Icon name="x" className="i-5" />
          </button>
        )}
        {children}
      </Panel>
    </div>
  );
}
