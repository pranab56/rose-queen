'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useCheckout } from '../CheckoutContext';
import Step2Info from '@/components/Step2Info';

export default function InfoPage() {
  const router = useRouter();
  const { getAmount, invoiceId, name, setName, email, setEmail, isInitialized } = useCheckout();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const amount = getAmount();

  useEffect(() => {
    if (isInitialized && amount === null) {
      router.replace('/checkout/amount');
    }
  }, [amount, router, isInitialized]);

  if (!isInitialized || amount === null) return null;

  const handleContinue = () => {
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setIsLoading(true);
    router.push('/checkout/pay');
  };

  const handleChangeAmount = () => {
    setIsLoading(true);
    router.push('/checkout/amount');
  };

  return (
    <Step2Info
      amount={amount}
      invoiceId={invoiceId}
      name={name}
      email={email}
      error={error}
      onNameChange={(v) => { setName(v); setError(''); }}
      onEmailChange={(v) => { setEmail(v); setError(''); }}
      onContinue={handleContinue}
      onChangeAmount={handleChangeAmount}
      loading={isLoading}
    />
  );
}
