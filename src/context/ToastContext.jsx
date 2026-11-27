import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import '../styles/toast.css';

const ToastContext = createContext(null);
const DURATION = 4000;

function ToastIcon({ type }) {
  if (type === 'error') {
    return (
      <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20" aria-hidden="true">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
  );
}

function ToastItem({ toast, onDone }) {
  const [state, setState] = useState('enter');
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    const r = requestAnimationFrame(() => setState('shown'));
    const t1 = setTimeout(() => setState('leave'), DURATION);
    const t2 = setTimeout(() => doneRef.current(), DURATION + 400);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  return (
    <li className={`toast toast--${toast.type} is-${state}`} role="status">
      <span className="toast__icon">
        <ToastIcon type={toast.type} />
      </span>
      <span className="toast__title">{toast.message}</span>
    </li>
  );
}

/** Lightweight toast notifications (bottom-right on desktop, full width on mobile). */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  const remove = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);
  const push = useCallback((type, message) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((list) => [...list.slice(-2), { id, type, message }]);
  }, []);
  const api = useMemo(
    () => ({ success: (m) => push('success', m), error: (m) => push('error', m) }),
    [push],
  );
  return (
    <ToastContext.Provider value={api}>
      {children}
      <section aria-label="Notifications" aria-live="polite" className="toaster">
        <ol className="toaster__list">
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onDone={() => remove(t.id)} />
          ))}
        </ol>
      </section>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
