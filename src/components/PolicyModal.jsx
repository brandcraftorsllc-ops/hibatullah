import { useRef } from 'react';
import Modal from './Modal.jsx';
import { legal } from '../data/site.js';

/** Privacy / Donation Policy dialog opened from the footer. kind: "privacy" | "policy" | null */
export default function PolicyModal({ kind, onClose }) {
  const last = useRef(kind);
  if (kind) last.current = kind;
  const doc = legal[kind || last.current];
  return (
    <Modal open={!!kind} onClose={onClose} label={doc?.title} className="policy" overlayClass="modal--sheet modal--policy" exitMs={200}>
      {doc && (
        <>
          <h3 className="policy__title">{doc.title}</h3>
          <div className="policy__body">
            {doc.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </>
      )}
    </Modal>
  );
}
