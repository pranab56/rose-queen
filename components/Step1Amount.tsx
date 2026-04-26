'use client';

import { useState } from 'react';
import { PRESET_AMOUNTS } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Step1Props {
  customAmount: string;
  selectedPreset: number | null;
  error: string;
  onCustomAmountChange: (val: string) => void;
  onPresetSelect: (val: number) => void;
  onContinue: () => void;
  loading?: boolean;
}

export default function Step1Amount({
  customAmount,
  selectedPreset,
  error,
  onCustomAmountChange,
  onPresetSelect,
  onContinue,
  loading = false,
}: Step1Props) {
  const [showAll, setShowAll] = useState(false);
  const visiblePresets = showAll ? PRESET_AMOUNTS : PRESET_AMOUNTS.slice(0, 4);
  const hiddenCount = PRESET_AMOUNTS.length - 4;

  return (
    <div className="step-content">
      {error && (
        <div className="alert alert-error">
          <span className="alert-icon">⊘</span>
          {error}
        </div>
      )}

      <div className="field-group">
        <label className="field-label">
          <span className="dollar-icon">$</span> Enter Custom Amount
        </label>
        <div className="input-wrapper">
          <span className="input-prefix">$</span>
          <input
            type="number"
            className="amount-input"
            value={customAmount}
            onChange={(e) => onCustomAmountChange(e.target.value)}
            placeholder="0"
            min="5"
            max="1000"
          />
        </div>
        <p className="field-hint">Enter amount between $5 and $1,000</p>
      </div>

      <div className="divider-label">OR CHOOSE PRESET AMOUNT</div>

      <div className="preset-grid">
        <AnimatePresence>
          {visiblePresets.map((amount) => (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              key={amount}
              className={`preset-btn ${selectedPreset === amount ? 'selected' : ''}`}
              onClick={() => onPresetSelect(amount)}
            >
              <span className="preset-currency">USD</span>
              <span className="preset-amount">${amount}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <button className="show-more-btn" onClick={() => setShowAll(!showAll)}>
        <span>{showAll ? '⌃' : '⌄'}</span> {showAll ? 'Show Less' : 'Show More'}{' '}
        {!showAll && <span className="badge">{hiddenCount}</span>}
      </button>

      <button className="continue-btn" onClick={onContinue} disabled={loading}>
        {loading ? <span className="spinner" /> : 'Continue to Payment →'}
      </button>
    </div>
  );
}
