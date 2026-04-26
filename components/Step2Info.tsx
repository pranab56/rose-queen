'use client';

import { useState } from 'react';

interface Step2InfoProps {
  amount: number;
  invoiceId: string;
  name: string;
  email: string;
  error: string;
  onNameChange: (val: string) => void;
  onEmailChange: (val: string) => void;
  onContinue: () => void;
  onChangeAmount: () => void;
  loading?: boolean;
}

export default function Step2Info({
  amount,
  invoiceId,
  name,
  email,
  error,
  onNameChange,
  onEmailChange,
  onContinue,
  onChangeAmount,
  loading = false,
}: Step2InfoProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(invoiceId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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

      {error && (
        <div className="alert alert-warning">
          <span>🛡</span> {error}
        </div>
      )}

      {/* Customer Info */}
      <div className="section-header">
        <span className="section-icon">👤</span> CUSTOMER INFORMATION
      </div>

      <div className="form-row">
        <div className="form-field">
          <input
            type="text"
            className="text-input"
            placeholder="John Doe"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
          />
          <label className="input-label">
            Full Name <span className="required">*</span>
          </label>
        </div>
        <div className="form-field">
          <input
            type="email"
            className="text-input"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
          />
          <label className="input-label">
            Email Address <span className="required">*</span>
          </label>
        </div>
      </div>

      <button className="continue-btn" onClick={onContinue} disabled={loading}>
        {loading ? <span className="spinner" /> : 'Continue to Payment →'}
      </button>
    </div>
  );
}
