# YDS — Your Development Solution

A standalone React + Vite front-end for the YDS agency. JP$TAR is not changed.

## Run locally
```bash
npm install
npm test
npm run dev
```
Open the address Vite prints. Build using `npm run build`.

## What's included
- Responsive agency website with separate pages at /, /services, /services/:id, /work, /work/jpstar, /pricing, /about, /contact, /portal, /portal/projects, /portal/billing and /portal/support; service filters, case study and quote builder. Vercel rewrite is included so refreshing or opening a page URL directly works.
- System/light/dark theme.
- Starting project and monthly price estimator, quote-required services.
- Local-only project brief workspace with download, deletion, sample milestone view and clearly marked billing/support placeholders.
- Public inquiry email can be configured in `.env.local` using `VITE_YDS_CONTACT_EMAIL`. If set, the form provides a mailto link for the customer to intentionally send their brief. It does not automatically submit data.

## Deployment
Use your existing YDS GitHub repository (not the JP$TAR repo). For a first deployment only, create a YDS repository and import it as a Vite project in your hosting provider. Use a commercial-compatible hosting plan if launching a commercial service. No backend keys or secrets are needed for this front-end. Set your public inquiry email when ready and redeploy.
```bash
git init
git add .
git commit -m "Launch YDS multi-page website v2"
git branch -M main
git remote add origin YOUR_NEW_REPOSITORY_URL
git push -u origin main
```

## Brand direction
YDS / Your Development Solution. Independent digital studio, official user-supplied purple and black YDS logo in public/images/yds-logo.webp. Purple sampled from the logo (#782ca1), black accents and white/light backgrounds. System, light and dark themes. Positioning: develop, manage, grow.

## Proposed starting services (USD)
Web development $500/project; website redesign $300/project; website maintenance $50/month; e-commerce management $150/month; SEO management $100/month. New e-commerce stores, custom apps and automation require scoped quotes. These are preliminary starting prices to validate with each prospective client; no amounts are charged online.

## Before accepting real clients / payments
1. Choose the business/contact inbox, domain and commercial hosting.
2. Define written deliverables, service limits, terms, privacy policy and cancellation/refund handling. Confirm pricing against actual time and costs.
3. Build a backend lead intake endpoint with validation, rate limits and consent; send leads to the business and provide secure confirmation. Do not retain sensitive customer data in browser storage.
4. Create separate YDS Supabase project(s), server-side role enforcement, private client and project tables with restrictive row-level security, authentication and verification, password recovery, admin access, and audit history. Replace local demo portal.
5. Set up separate YDS payment/subscription infrastructure. Implement server-created payment sessions and verified webhooks; keep payment credentials server-side; test failures, cancellation and renewals before live mode.
6. Test on mobile and desktop, accessibility, navigation, forms and real backend flows, then launch. Use JP$TAR as an in-house case study, not a claimed external paying client.

The included portal and brief builder are a front-end MVP, not production client authentication, CRM, project management, payment collection, messaging or invoicing. Browser-local drafts can be deleted. Do not enter confidential project details until secure backend is connected.

## Portfolio management
The public gallery reads **src/projects.json**. To create another project:
```bash
npm run project:add
```
Answer the prompts for project title, category, project status, summary, goal, technical details, optional HTTPS live link and optional screenshot file. Choose whether to feature the project on the homepage. You can also edit the JSON directly and put screenshots in public/images.
Each project is available at /work/your-project-slug. Filters are generated from the project categories, and the full gallery shows every entry. The homepage displays up to three featured cards. Commit your changes and push to redeploy; visitors will then see the new project. This is an owner-side local publishing workflow, not a live admin CMS. No login or extra dashboard is exposed to public visitors.
The current gallery includes JP$TAR, EstateHub and EduFinance using real project screenshots and owner-provided website URLs. EduFinance shows sample demo-account data. ProsperPips has been removed. Keep the existing /work/real-estate URL for EstateHub so earlier links remain valid. Future prototype entries should be clearly labeled, with no invented live links or client claims.

## Scroll and identity
Sections, cards and previews use progressive IntersectionObserver entrance effects, with staggered reveals, and respect reduced-motion accessibility preferences.
The background-removed logo PNG was generated from the official supplied logo and retains the artwork closely; the original WebP is kept as a reference. Dark mode renders a light lettering variant through CSS, with no matte background.
Keep the project folder name YDS and the archive name YDS-Website.zip; use your existing YDS repository rather than creating a new repo or changing domain for each update.
