'use client';

import { useState } from 'react';
import {
  isCashAppSupported,
  getCashAppDiscount,
  CASHAPP_SUPPORTED,
} from '@/lib/utils';

interface Step3PayProps {
  amount: number;
  invoiceId: string;
  name: string;
  email: string;
  onChangeAmount: () => void;
  onEditInfo: () => void;
}

export default function Step3Pay({
  amount,
  invoiceId,
  name,
  email,
  onChangeAmount,
  onEditInfo,
}: Step3PayProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const cashAppOk = isCashAppSupported(amount);
  const discount = getCashAppDiscount(amount);
  const discountedAmount = (amount - discount).toFixed(2);

  const handleCopy = () => {
    navigator.clipboard.writeText(invoiceId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCashAppPay = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, name, email }),
      });

      const data = await res.json();

      if (!res.ok || !data.paymentLink) {
        throw new Error(data.error || 'Failed to create payment');
      }

      // This redirects to Cash App on mobile automatically
      window.location.href = data.paymentLink;
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  const handleCashApp2Pay = async () => {
    // Cash App 2.0 - direct at full price
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, name, email }),
      });

      const data = await res.json();
      if (!res.ok || !data.paymentLink) throw new Error(data.error || 'Failed');
      window.location.href = data.paymentLink;
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="step-content">
      {/* Amount Card */}
      <div className="amount-card">
        <div className="amount-display">${amount}</div>
        <button className="invoice-badge" onClick={handleCopy}>
          <span>📋</span> Invoice #{invoiceId}
        </button>
        <p className="invoice-hint">
          {copied ? '✓ Copied!' : 'Click to copy · Save for future reference'}
        </p>
        <button className="change-btn" onClick={onChangeAmount}>
          ✏ Change
        </button>
      </div>

      {/* Customer summary */}
      <div className="section-header">
        <span className="section-icon">👤</span> CUSTOMER INFORMATION
      </div>
      <div className="form-row">
        <div className="form-field">
          <input
            type="text"
            className="text-input filled"
            value={name}
            readOnly
          />
          <label className="input-label">Full Name <span className="required">*</span></label>
        </div>
        <div className="form-field">
          <input
            type="email"
            className="text-input filled"
            value={email}
            readOnly
          />
          <label className="input-label">Email Address <span className="required">*</span></label>
        </div>
      </div>
      <button className="edit-link" onClick={onEditInfo}>
        ✏ Edit name or email
      </button>

      {error && (
        <div className="alert alert-error" style={{ marginTop: '1rem' }}>
          <span>⊘</span> {error}
        </div>
      )}

      {/* Payment Method */}
      <div className="section-header" style={{ marginTop: '1.5rem' }}>
        <span className="section-icon">💳</span> PAYMENT METHOD
      </div>

      {/* Cash App Pay Button (with 5% discount) */}
      <button
        className="cashapp-btn primary"
        onClick={handleCashAppPay}
        disabled={loading}
      >
        {loading ? (
          <span className="spinner" />
        ) : (
          <>
            <span className="cashapp-icon">$</span>
            Pay With Cash App – ${discountedAmount}
            <span className="save-badge">SAVE 5%</span>
          </>
        )}
        {!loading && (
          <div className="cashapp-sub">
            <s>${amount}.00</s> — You save ${discount.toFixed(2)}
          </div>
        )}
      </button>

      {/* Warning if amount not supported */}
      {!cashAppOk && (
        <div className="cashapp-warning">
          <div className="warning-title">⚠ Cash App Unavailable</div>
          <p className="warning-text">
            Amount ${amount} is not available. Try $20 or more for Cash App payment.
          </p>
          <div className="supported-label">Supported amounts:</div>
          <div className="amount-pills">
            {CASHAPP_SUPPORTED.map((a) => (
              <span key={a} className="pill">${a}</span>
            ))}
          </div>
          <p className="pill-hint">ℹ Click any amount to update your payment</p>
        </div>
      )}

      {/* Cash App 2.0 Button */}
      <button
        className="cashapp-btn secondary"
        onClick={handleCashApp2Pay}
        disabled={loading}
      >
        {loading ? (
          <span className="spinner" />
        ) : (
          <>
            <span className="cashapp-icon">$</span>
            Pay with CashApp 2.0 – ${amount}
          </>
        )}
      </button>
    </div>
  );
}
