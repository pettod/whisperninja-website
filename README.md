# WhisperNinja Landing Page

Next.js landing page with Polar.sh payments, Supabase, and Superwhisper.com license keys.

## Tech Stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Polar.sh, Supabase, Resend (email).

## Quick Start

```bash
npm install
# Add .env.local with your vars (see Environment below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Set in `.env.local`: Supabase URL/keys, `SUPERWHISPER_API_KEY`, `NEXT_PUBLIC_POLAR_PRODUCT_ID`, `NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO`, `NEXT_PUBLIC_POLAR_PRODUCTION` (Pro checkout URL), `POLAR_WEBHOOK_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, `NEXT_PUBLIC_APP_URL`.

## Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel deployment and Polar webhook setup.

## Customize

- **Hero:** `components/Hero.tsx`
- **Features:** `components/Features.tsx`
- **Pricing:** `components/Pricing.tsx`
- **Metadata:** `app/layout.tsx`
