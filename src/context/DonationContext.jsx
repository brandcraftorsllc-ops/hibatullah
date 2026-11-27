import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import DonationModal from '../components/DonationModal.jsx';

const DonationContext = createContext(null);

/**
 * Global donation checkout. Any component can call
 * openDonation({ fund, frequency, amount }) to open the checkout dialog.
 * `pulse` increments after each successful gift (drives the hero celebration).
 */
export function DonationProvider({ children }) {
  const [request, setRequest] = useState(null);
  const [pulse, setPulse] = useState(0);

  const openDonation = useCallback((opts = {}) => {
    setRequest({ fund: 'General Sadaqah', frequency: 'one-time', amount: 50, ...opts });
  }, []);
  const close = useCallback(() => setRequest(null), []);
  const celebrate = useCallback(() => setPulse((p) => p + 1), []);

  const value = useMemo(() => ({ openDonation, pulse, celebrate }), [openDonation, pulse, celebrate]);

  return (
    <DonationContext.Provider value={value}>
      {children}
      <DonationModal request={request} onClose={close} onGiven={celebrate} />
    </DonationContext.Provider>
  );
}

export function useDonation() {
  const ctx = useContext(DonationContext);
  if (!ctx) throw new Error('useDonation must be used inside DonationProvider');
  return ctx;
}
