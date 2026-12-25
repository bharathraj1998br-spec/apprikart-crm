# Apprikart CRM — starter application

A light-theme Next.js CRM starter for Apprikart Digital Solutions, with HustleBot and Fleexa workspaces.

## Included in this first milestone
- Dashboard overview with clearly marked illustrative KPIs and chart data.
- Leads list, search, add-lead modal, and editable pipeline stages.
- Sales pipeline board.
- Contacts and companies views with starter records based on the supplied sheets.
- HustleBot messaging cost calculator with editable utility, marketing, authentication, service, provider and GST rates.
- HustleBot invoice register with selected records transcribed from the supplied billing sheet.
- Fleexa device subscription calculator and configurable commercial components.
- Subscription, invoice, reports and settings navigation placeholders.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Important implementation notes
- This is a front-end MVP. Data currently lives in browser memory and resets on refresh.
- Do not use the sample dashboard KPIs as actual company financial figures; they are illustrative placeholders.
- The invoice and contact rows are a limited initial transcription, not a complete import of all source rows. Verify invoice references, duplicate invoice numbers, cancelled invoices, TDS adjustments and payment reconciliation before using this for accounts.
- Messaging rates are editable examples. Configure current Meta/BSP rates, message categories, customer selling rates, effective dates and GST treatment before generating customer invoices.
- Before production use, add PostgreSQL, authentication, authorization, server-side validation, audit logs, encrypted secrets, backups, and tested import/reconciliation workflows.

## Suggested deployment
Deploy the Next.js app to Vercel or AWS Amplify after connecting the repository. Add a managed PostgreSQL database (for example AWS RDS or Neon) in the next milestone. Never store production credentials in source code; use deployment environment variables.

## Backend API
A Node.js + Express + TypeScript + Prisma + PostgreSQL backend is included in `backend/`. See `backend/README.md` for setup, environment variables, migrations, seed and API routes. The existing frontend is still a prototype and needs API integration before it reads/writes live backend data.
