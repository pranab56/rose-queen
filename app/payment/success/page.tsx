import Link from 'next/link';

export default function SuccessPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const orderId = searchParams?.orderId || '';

  return (
    <div className="page">
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">👑</span>
            <span className="logo-text">ROSE QUEEN</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="card success-card">
          <div className="success-icon">✓</div>
          <h1 className="success-title">Payment Successful!</h1>
          <p className="success-text">
            Your payment has been processed successfully. Thank you for your purchase.
          </p>
          {orderId && (
            <p className="success-order">Order ID: <strong>{orderId}</strong></p>
          )}
          <Link href="/checkout" className="continue-btn" style={{ display: 'inline-block', textDecoration: 'none', textAlign: 'center' }}>
            Make Another Payment
          </Link>
        </div>
      </main>

      <footer className="site-footer">
        <p>© 2026 ROSE QUEEN. All rights reserved.</p>
      </footer>
    </div>
  );
}
