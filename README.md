# CashCollect (MVP) — Automated overdue-invoice reminders

SaaS for B2B SMEs (DE/EU): import invoices CSV, see overdue, send polite reminder emails automatically. Monetize with Stripe subscriptions (99/299 €/mo).

## What’s included
- Landing page + pricing (`app/page.js`)
- Demo dashboard with CSV import + reminder log (`app/dashboard/page.js`)
- Reminder API (simulated without key, real with Resend) (`app/api/send-reminders/route.js`)
- Stripe Checkout (`app/api/checkout/route.js`)
- Cold-email templates (`emails/`) and sample data (`sample-invoices.csv`)

## Run locally (0 €)
1. Install Node.js 18+.
2. In this folder:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000 (dashboard: /dashboard). Reminders are simulated until you add a key.

## Make it live & start earning (you do these clicks)
1. **GitHub** (free) — https://github.com/signup  
   - Create a repo, upload this folder (or `git init && git push`).

2. **Vercel** (free hosting) — https://vercel.com/signup (sign in with GitHub)  
   - “Add New Project” → import the repo → Deploy. You get a live URL.

3. **Stripe** (get paid) — https://dashboard.stripe.com/register  
   - Create 2 Products: Starter 99€/month, Pro 299€/month. Copy each **Price ID** (`price_...`).  
   - Get your **Secret key** (`sk_live_...` or `sk_test_...`) from Developers → API keys.  
   - In Vercel: Project → Settings → Environment Variables add:
     - `STRIPE_SECRET_KEY` = your secret key
     - `STRIPE_PRICE_STARTER` = price_... (99€)
     - `STRIPE_PRICE_PRO` = price_... (299€)
   - Redeploy. The pricing buttons now open real checkout.

4. **Resend** (send emails) — https://resend.com/signup  
   - Create an API key (`re_...`), verify your domain (or use onboarding sender for tests).  
   - Add in Vercel env vars:
     - `RESEND_API_KEY` = re_...
     - `FROM_EMAIL` = `CashCollect <you@yourdomain.com>`
   - Redeploy. “Send reminders” now emails real customers.

## 0€ go-to-market (no calls, no ads)
- Pick a niche (e.g. German construction/wholesale SMEs). Build a list of 50 companies/day (website contact emails).
- Send `emails/cold-email-de.txt` (personalize {{firmenname}}). Follow up with `emails/followups.txt`.
- Offer: “14-day free setup by email, then 99€/mo”. Close by sending your Stripe checkout link.
- Goal math: 50 customers x 2,000€ or 34 x 2,999€ = ~100k€/mo (realistic only after validation).

## Notes / limits
- MVP stores nothing server-side (CSV in-browser). For production add a DB (Supabase free tier), auth, and DATEV/SevDesk import.
- You must comply with GDPR/unsubscribe and email-sending rules; use verified business contacts.
- No income is guaranteed—validate with real paying pilots first.
