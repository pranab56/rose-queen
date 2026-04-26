export interface PaymentState {
  step: 1 | 2;
  amount: number | null;
  customAmount: string;
  selectedPreset: number | null;
  name: string;
  email: string;
  invoiceId: string;
  error: string;
}

export interface PresetAmount {
  value: number;
  label: string;
}
