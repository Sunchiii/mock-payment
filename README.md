# Mock Payment Testing UI

A Next.js application for testing payment flows with real-time status updates via polling and Server-Sent Events (SSE).

## Features

- 💸 **Transfer Screen**: Enter payment details (amount, recipient, note)
- ✅ **Confirmation Screen**: Review transaction details before confirming
- 📱 **QR Scanner**: Scan QR codes for payments (UI mockup)
- 📊 **Payment Status**: Real-time status updates via SSE or polling
- 🌐 **Lao Language Support**: Full UI in Lao script

## API Endpoints

The app integrates with the following Supabase Edge Functions:

- `GET /payment-status/:transactionId` - Poll payment status
- `GET /payment-events/:transactionId` - Subscribe to payment events via SSE
- `POST /mark-paid` - Mark a payment as paid (for testing)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Payment Flow

1. **Transfer Screen** (`/`): Enter payment amount and details
2. **Confirmation Screen** (`/confirm`): Review and confirm transaction
3. **Status Screen** (`/status`): Monitor payment status in real-time

## Testing

The app generates a unique transaction ID for each payment. You can:

- Use SSE (default) for real-time updates
- Toggle to polling mode in the status screen
- Manually mark payments as paid via the API

## Project Structure

```
├── app/
│   ├── page.tsx          # Home/Transfer screen
│   ├── confirm/
│   │   └── page.tsx      # Confirmation screen
│   ├── scan/
│   │   └── page.tsx      # QR scanner screen
│   └── status/
│       └── page.tsx      # Payment status screen
├── components/
│   └── TransferScreen.tsx
└── lib/
    └── api.ts            # API utility functions
```
