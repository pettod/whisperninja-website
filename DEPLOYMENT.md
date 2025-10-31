# Deployment Guide

## Quick Start Deployment to Vercel

### Step 1: Prepare Your Code

1. Ensure all your environment variables are ready
2. Push your code to a GitHub repository

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/whisperninja-website.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (default)
   - **Output Directory:** `.next` (default)

### Step 3: Add Environment Variables

In the Vercel project settings, add all environment variables from `env.example`:

**Required Variables:**
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPERWHISPER_API_KEY`
- `NEXT_PUBLIC_POLAR_PRODUCT_ID`
- `NEXT_PUBLIC_POLAR_PRODUCT_ID_PRO`
- `POLAR_WEBHOOK_SECRET`
- `RESEND_API_KEY` (or your email service key)
- `EMAIL_FROM`
- `NEXT_PUBLIC_APP_URL`

### Step 4: Set Up Supabase Database

1. Log into your Supabase dashboard
2. Go to SQL Editor
3. Run the migration SQL from `supabase/migrations/001_create_licenses_table.sql`

Alternatively, copy the SQL from `lib/supabase.ts` (the `createTablesSQL` constant).

### Step 5: Configure Polar.sh Webhook

1. Log into your Polar.sh dashboard
2. Navigate to Settings → Webhooks
3. Add a new webhook:
   - **URL:** `https://yourdomain.vercel.app/api/webhook/polar`
   - **Events:** Select `payment.succeeded` (and any other relevant events)
   - **Secret:** Note this value and add it as `POLAR_WEBHOOK_SECRET` in Vercel

### Step 6: Test Your Deployment

1. Visit your deployed site
2. Test the checkout flow (use Polar.sh test mode)
3. Verify the webhook receives events (check Vercel logs)
4. Verify license keys are generated and emailed

### Step 7: Custom Domain (Optional)

1. In Vercel project settings, go to Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update webhook URL in Polar.sh to use your custom domain

## Post-Deployment Checklist

- [ ] All environment variables are set in Vercel
- [ ] Supabase database tables are created
- [ ] Polar.sh webhook is configured with correct URL
- [ ] Email service (Resend/SendGrid) is configured
- [ ] Test purchase flow works end-to-end
- [ ] License keys are being generated correctly
- [ ] Emails are being sent to customers
- [ ] Custom domain is configured (if applicable)
- [ ] Analytics/monitoring is set up (optional)

## Troubleshooting Deployment

### Build Fails

- Check that all dependencies are in `package.json`
- Verify TypeScript configuration is correct
- Check build logs for specific errors

### Webhook Not Receiving Events

- Verify webhook URL in Polar.sh is correct
- Check Vercel function logs: `vercel logs --follow`
- Ensure webhook secret matches (if using signature verification)
- Test webhook URL is accessible (should return 200 for GET)

### Environment Variables Not Working

- Ensure `NEXT_PUBLIC_*` variables are set for client-side access
- Restart deployment after adding new variables
- Check Vercel logs for undefined variable errors

### Database Connection Errors

- Verify Supabase credentials are correct
- Check Supabase project is active and not paused
- Ensure service role key has necessary permissions
- Verify table schema matches what the code expects

## Monitoring

Set up monitoring for production:

1. **Error Tracking:** Add Sentry or similar
2. **Logs:** Use Vercel's built-in logging or connect to external service
3. **Uptime Monitoring:** Use UptimeRobot or similar
4. **Analytics:** Add Google Analytics or Plausible

## Security Considerations

1. **Webhook Verification:** Implement signature verification for Polar.sh webhooks
2. **API Rate Limiting:** Consider adding rate limiting to API routes
3. **CORS:** Configure CORS properly if needed
4. **Environment Variables:** Never commit `.env.local` to Git
5. **Supabase RLS:** Review and tighten Row Level Security policies

