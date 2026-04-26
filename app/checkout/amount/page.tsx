'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCheckout } from '../CheckoutContext';
import Step1Amount from '@/components/Step1Amount';

export default function AmountPage() {
  const router = useRouter();
  const { customAmount, setCustomAmount, selectedPreset, setSelectedPreset, getAmount, isInitialized } = useCheckout();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCustomAmountChange = (val: string) => {
    setCustomAmount(val);
    setSelectedPreset(null);
    setError('');
  };

  const handlePresetSelect = (val: number) => {
    setSelectedPreset(val);
    setCustomAmount(val.toString());
    setError('');
  };

  const handleContinue = () => {
    const amount = getAmount();
    if (!amount || amount < 5 || amount > 1000) {
      setError('Please select a valid amount.');
      return;
    }
    setError('');
    setIsLoading(true);
    router.push('/checkout/info');
  };

  if (!isInitialized) return null;

  return (
    <Step1Amount
      customAmount={customAmount}
      selectedPreset={selectedPreset}
      error={error}
      onCustomAmountChange={handleCustomAmountChange}
      onPresetSelect={handlePresetSelect}
      onContinue={handleContinue}
      loading={isLoading}
    />
  );
}
