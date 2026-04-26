# 👑 Rose Queen – Payment Portal

Next.js payment portal with Cash App Pay via Square.

## Project Structure

```
rose-queen/
├── app/
│   ├── api/
│   │   ├── create-payment/route.ts   ← Square payment link API
│   │   └── webhook/route.ts          ← Square webhook handler
│   ├── checkout/page.tsx             ← Main checkout page (3 steps)
│   ├── payment/success/page.tsx      ← Success page after payment
│   ├── globals.css                   ← All styles
│   ├── layout.tsx
│   └── page.tsx                      ← Redirects to /checkout
├── components/
│   ├── Step1Amount.tsx               ← Amount selection
│   ├── Step2Info.tsx                 ← Customer info
│   └── Step3Pay.tsx                  ← Cash App payment buttons
├── lib/utils.ts                      ← Helper functions
├── types/index.ts
├── .env.local.example
└── package.json
```

## Setup Guide

### 1. Install dependencies
```bash
npm install
```

### 2. Setup Square Account
1. Go to https://developer.squareup.com
2. Create a new Application
3. Go to **Credentials** tab
4. Copy your **Sandbox Access Token** and **Location ID**

### 3. Configure Environment
```bash
cp .env.local.example .env.local
# Fill in your Square credentials
```

### 4. Enable Cash App Pay in Square
1. Go to Square Dashboard → **Payment Methods**
2. Enable **Cash App Pay**
3. Accept the terms

### 5. Run Development Server
```bash
npm run dev
# Open http://localhost:3000
```

### 6. Activate Square API (remove demo mode)
In `app/api/create-payment/route.ts`:
- Uncomment the Square client block
- Remove the demo mode block at the bottom

### 7. Setup Webhooks (for production)
1. Square Dashboard → **Webhooks**
2. Add endpoint: `https://yourdomain.com/api/webhook`
3. Subscribe to: `payment.completed`, `payment.failed`
4. Copy the **Signature Key** to `.env.local`

## How Cash App Pay Works

```
User clicks "Pay With Cash App"
        ↓
/api/create-payment called (Square API)
        ↓
Square returns a payment link URL
        ↓
window.location.href = paymentLink
        ↓
📱 Cash App opens on mobile automatically
        ↓
User confirms payment in Cash App
        ↓
Square sends webhook to /api/webhook
        ↓
User redirected to /payment/success
```

## Payment Flow (3 Steps)

| Step | What happens |
|------|-------------|
| 1 | User selects amount ($5–$1,000) via custom input or preset |
| 2 | User enters name & email, invoice ID generated |
| 3 | User pays via Cash App (5% discount) or Cash App 2.0 |

## Supported Cash App Amounts
$20, $25, $31, $40, $50, $60, $100, $125, $130, $150, $200, $300, $400, $500

## Production Checklist
- [ ] Switch Square to Production environment
- [ ] Replace Sandbox tokens with Production tokens
- [ ] Set `NEXT_PUBLIC_URL` to your real domain
- [ ] Setup webhook endpoint in Square Dashboard
- [ ] Test with real Cash App on mobile
