export function generateInvoiceId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'EIMG';
  for (let i = 0; i < 12; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export const PRESET_AMOUNTS = [10, 15, 20, 25, 31, 40, 50, 60, 75, 100, 125, 130, 150, 200, 300, 400, 500];

export const CASHAPP_SUPPORTED = [20, 25, 31, 40, 50, 60, 100, 125, 130, 150, 200, 300, 400, 500];

export function isCashAppSupported(amount: number): boolean {
  return CASHAPP_SUPPORTED.includes(amount);
}

export function getCashAppDiscount(amount: number): number {
  return Math.round(amount * 0.05 * 100) / 100;
}
