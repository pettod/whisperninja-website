# WhisperNinja Landing Page

A modern, single-page landing website built with Next.js, Tailwind CSS, and integrated with Polar.sh for payments and Superwhisper.com for license key management.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Smooth animations with Framer Motion
- 💳 Integrated with Polar.sh for payment processing
- 🔑 Automatic license key generation via Superwhisper.com API
- 📧 Email delivery of license keys after purchase
- 🗄️ Supabase database for transaction tracking
- 🚀 Optimized for Vercel deployment

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Payments:** Polar.sh
- **License Management:** Superwhisper.com API
- **Database:** Supabase (PostgreSQL)
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account
- A Polar.sh account with products configured
- A Superwhisper.com API key
- An email service account (Resend, SendGrid, etc.)

### Installation

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

Copy the `.env.example` file to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in all the required environment variables in `.env.local`.

3. **Set up Supabase database:**

- Create a new Supabase project
- Go to the SQL Editor and run the SQL from `lib/supabase.ts` (the `createTablesSQL` constant)
- Or copy and run this SQL:

```sql
CREATE TABLE IF NOT EXISTS licenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  transaction_id TEXT UNIQUE NOT NULL,
  customer_email TEXT NOT NULL,
  product_id TEXT NOT NULL,
  license_key TEXT UNIQUE NOT NULL,
  amount NUMERIC NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_license_key ON licenses(license_key);
CREATE INDEX IF NOT EXISTS idx_customer_email ON licenses(customer_email);
CREATE INDEX IF NOT EXISTS idx_transaction_id ON licenses(transaction_id);

ALTER TABLE licenses ENABLE ROW LEVEL SECURITY;
```

4. **Configure Polar.sh webhook:**

- In your Polar.sh dashboard, set up a webhook pointing to:
  ```
  https://yourdomain.com/api/webhook/polar
  ```
- Make sure to note your webhook secret for verification

5. **Update product IDs:**

- Replace the placeholder product IDs in `components/Pricing.tsx` with your actual Polar.sh product IDs
- Or set them via environment variables

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Updating Content

1. **Hero Section:** Edit `components/Hero.tsx`
   - Update app name, tagline, and description
   - Modify CTA button text and links

2. **Features:** Edit `components/Features.tsx`
   - Update the `features` array with your actual features
   - Change icons and descriptions

3. **Pricing:** Edit `components/Pricing.tsx`
   - Update `pricingPlans` array with your products
   - Modify pricing, features, and product IDs

4. **Footer:** Edit `components/Footer.tsx`
   - Update social links
   - Change footer content

5. **Metadata:** Edit `app/layout.tsx`
   - Update SEO metadata (title, description, Open Graph tags)

### Styling

- Tailwind configuration: `tailwind.config.ts`
- Global styles: `app/globals.css`
- Gradient colors and animations can be customized in the component files

## API Routes

### `/api/webhook/polar` (POST)

Handles Polar.sh payment webhooks:
- Receives payment confirmation
- Generates license key via Superwhisper.com API
- Stores transaction in Supabase
- Sends license key via email

**Note:** Make sure to verify webhook signatures in production.

### `/api/licenses/verify` (POST)

Verifies license keys:
- Checks Supabase database first
- Falls back to Superwhisper.com API verification
- Returns license validity and associated data

**Request body:**
```json
{
  "license_key": "your-license-key"
}
```

## Deployment to Vercel

1. **Push your code to GitHub:**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/whisperninja-website.git
git push -u origin main
```

2. **Deploy to Vercel:**

- Go to [Vercel](https://vercel.com)
- Import your GitHub repository
- Add all environment variables from `.env.local`
- Deploy

3. **Configure webhook URL:**

- Update Polar.sh webhook URL to your Vercel domain:
  ```
  https://yourdomain.vercel.app/api/webhook/polar
  ```

4. **Set up custom domain (optional):**

- In Vercel project settings, add your custom domain
- Update webhook URLs accordingly

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `SUPABASE_URL` | Your Supabase project URL | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (for API routes) | Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Public Supabase URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPERWHISPER_API_KEY` | API key for Superwhisper.com | Yes |
| `NEXT_PUBLIC_POLAR_PRODUCT_ID` | Polar.sh product ID for standard plan | Yes |
| `NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO` | Polar.sh product ID for pro plan | Yes |
| `POLAR_WEBHOOK_SECRET` | Secret for verifying Polar.sh webhooks | Recommended |
| `RESEND_API_KEY` | API key for Resend email service | Yes (or use another service) |
| `EMAIL_FROM` | Sender email address | Yes |
| `NEXT_PUBLIC_APP_URL` | Your app's public URL | Yes |

## Important Notes

1. **Webhook Security:** Implement proper webhook signature verification in production. Polar.sh may provide webhook signatures - verify them before processing.

2. **Email Service:** The example uses Resend, but you can replace it with any email service (SendGrid, AWS SES, etc.). Update the `sendLicenseEmail` function in `app/api/webhook/polar/route.ts`.

3. **Superwhisper API:** Make sure to check Superwhisper.com's API documentation for the exact endpoint structure and required parameters. Adjust the API calls accordingly.

4. **Error Handling:** Add comprehensive error logging and monitoring (e.g., Sentry) for production.

5. **Rate Limiting:** Consider adding rate limiting to API routes to prevent abuse.

## Troubleshooting

### License keys not being generated

- Check Superwhisper.com API key is correct
- Verify API endpoint URLs are correct
- Check webhook is receiving requests (check Vercel logs)

### Emails not being sent

- Verify email service API key
- Check email service logs
- Ensure `EMAIL_FROM` is a verified sender

### Database errors

- Verify Supabase credentials
- Check table schema matches expected structure
- Ensure RLS policies allow service role access

## License

This project is created for WhisperNinja. Customize as needed for your use case.

## Support

For issues or questions, please check:
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS documentation: https://tailwindcss.com/docs
- Polar.sh documentation: https://docs.polar.sh
- Superwhisper.com API documentation: https://superwhisper.com/docs

