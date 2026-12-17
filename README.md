This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Payments (Razorpay) setup

Checkout takes real payments through Razorpay and records them in WooCommerce.

1. Copy `.env.example` to `.env.local` and fill in the WooCommerce and Razorpay values
   (on Vercel/Hostinger, add the same names as environment variables and redeploy).
2. In the Razorpay Dashboard add a webhook: `https://YOUR-DOMAIN/api/razorpay/webhook`,
   events `payment.captured`, `order.paid`, `payment.failed`, and the same secret as `RAZORPAY_WEBHOOK_SECRET`.
3. Start with `rzp_test_` keys and Razorpay's test cards/UPI, then switch to `rzp_live_` keys
   (both the ID and the secret) once your Razorpay account is activated.

How it works: the cart is sent to `/api/checkout/create`, which creates an unpaid WooCommerce order and a
Razorpay order for that order's total (the browser never decides the price). Razorpay Checkout opens; on
success `/api/checkout/verify` checks the signature, confirms the amount with Razorpay and marks the
WooCommerce order paid. The webhook does the same if the customer closes the tab right after paying.
The WordPress Razorpay plugin isn't needed for this flow.
