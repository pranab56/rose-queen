'use client';

import { usePathname } from 'next/navigation';
import { CheckoutProvider, useCheckout } from './CheckoutContext';
import { AnimatePresence, motion } from 'framer-motion';

function CheckoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isInitialized } = useCheckout();

  let step = 1;
  if (pathname.includes('/info')) step = 2;
  else if (pathname.includes('/pay')) step = 3;

  return (
    <div className="page">
      {/* Header */}
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">👑</span>
            <span className="logo-text">ROSE QUEEN</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="main">
        <div className="card">
          {/* Card Header */}
          <div className="card-header">
            <h1 className="card-title">ROSE QUEEN</h1>
          </div>

          {isInitialized ? (
            <>
              {/* Stepper */}
              <div className="stepper">
                <div className={`step-dot ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
                  {step > 1 ? '✓' : '1'}
                </div>
                <span className={`step-label ${step === 1 ? 'active' : ''}`}>Details</span>
                <div className="step-line" />
                <div className={`step-dot ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
                  {step > 2 ? '✓' : '2'}
                </div>
                <span className={`step-label ${step === 2 ? 'active' : ''}`}>Pay</span>
                {step === 3 && (
                  <>
                    <div className="step-line" />
                    <div className="step-dot active">3</div>
                    <span className="step-label active">Confirm</span>
                  </>
                )}
              </div>

              {/* Animated Content Wrapper */}
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={pathname}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    {children}
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          ) : (
            /* Full-card loading screen on reload */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 0', gap: '1rem' }}>
              <span className="spinner" style={{ width: '36px', height: '36px', borderTopColor: 'var(--primary)' }} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', letterSpacing: '0.05em' }}>Loading...</p>
            </div>
          )}

          {/* Footer badges */}
          <div className="security-badges">
            <span className="badge-item">🔒 SSL Encrypted</span>
            <span className="badge-item">🛡 Secure Payment</span>
            <span className="badge-item">👤 Data Protected</span>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <p>© 2026 ROSE QUEEN. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <CheckoutProvider>
      <CheckoutShell>{children}</CheckoutShell>
    </CheckoutProvider>
  );
}
