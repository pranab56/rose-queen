'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { generateInvoiceId } from '@/lib/utils';

interface CheckoutContextType {
  customAmount: string;
  setCustomAmount: (val: string) => void;
  selectedPreset: number | null;
  setSelectedPreset: (val: number | null) => void;
  name: string;
  setName: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  invoiceId: string;
  getAmount: () => number | null;
  isInitialized: boolean;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [invoiceId, setInvoiceId] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('checkoutState');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.customAmount) setCustomAmount(parsed.customAmount);
        if (parsed.selectedPreset !== undefined && parsed.selectedPreset !== null) setSelectedPreset(parsed.selectedPreset);
        if (parsed.name) setName(parsed.name);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.invoiceId) setInvoiceId(parsed.invoiceId);
        else setInvoiceId(generateInvoiceId());
      } catch (e) {
        setInvoiceId(generateInvoiceId());
      }
    } else {
      setInvoiceId(generateInvoiceId());
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (!isInitialized) return;
    localStorage.setItem('checkoutState', JSON.stringify({
      customAmount,
      selectedPreset,
      name,
      email,
      invoiceId
    }));
  }, [customAmount, selectedPreset, name, email, invoiceId, isInitialized]);

  const getAmount = (): number | null => {
    if (selectedPreset !== null) return selectedPreset;
    const v = parseFloat(customAmount);
    return isNaN(v) ? null : v;
  };

  return (
    <CheckoutContext.Provider
      value={{
        customAmount,
        setCustomAmount,
        selectedPreset,
        setSelectedPreset,
        name,
        setName,
        email,
        setEmail,
        invoiceId,
        getAmount,
        isInitialized,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}
