'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useCheckout } from '../CheckoutContext';
import Step3Pay from '@/components/Step3Pay';

export default function PayPage() {
  const router = useRouter();
  const { getAmount, invoiceId, name, email, isInitialized } = useCheckout();
  const amount = getAmount();

  useEffect(() => {
    if (isInitialized) {
      if (amount === null) {
        router.replace('/checkout/amount');
      } else if (!name.trim() || !email.trim()) {
        router.replace('/checkout/info');
      }
    }
  }, [amount, name, email, router, isInitialized]);

  if (!isInitialized || amount === null || !name.trim() || !email.trim()) return null;

  return (
    <Step3Pay
      amount={amount}
      invoiceId={invoiceId}
      name={name}
      email={email}
      onChangeAmount={() => router.push('/checkout/amount')}
      onEditInfo={() => router.push('/checkout/info')}
    />
  );
}
