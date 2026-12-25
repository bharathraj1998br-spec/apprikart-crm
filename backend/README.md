# Apprikart CRM Backend API

Node.js + Express + TypeScript + Prisma + PostgreSQL API for the Apprikart CRM.

## Included modules
- JWT login and current-user endpoint
- Role-based access control (SUPER_ADMIN, ADMIN, SALES, ACCOUNTS, SUPPORT)
- Companies, leads, activities and dashboard summary
- HustleBot message rate configuration and message cost/margin calculation
- Product subscriptions and renewal dates
- Invoices, GST calculation, invoice items and payment allocation
- Fleexa fleet assets and device/hardware cost fields

## Local setup
1. Install Node.js 20+ and PostgreSQL 15+.
2. Create a database named `apprikart_crm`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`, a long random `JWT_SECRET`, and a unique `ADMIN_PASSWORD` (12+ characters).
4. Run:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
```

API runs at `http://localhost:4000`. Health check: `GET /health`.

## Authentication
`POST /api/auth/login` with `{ "email": "admin@apprikart.com", "password": "..." }` returns a bearer token. Send it as `Authorization: Bearer <token>` for `/api/*` routes. `/api/auth/me` also requires the bearer token.

## Main routes
- `GET/POST /api/companies`
- `GET/POST/PATCH /api/leads`
- `GET/POST /api/activities`
- `GET /api/dashboard`
- `GET/POST /api/subscriptions`
- `GET/POST /api/message-rates` (rate creation restricted to admin/accounts roles)
- `POST /api/message-usage/calculate`
- `GET/POST /api/invoices` (invoice creation restricted to admin/accounts roles)
- `POST /api/invoices/:id/payments` (accounts/admin roles)
- `GET/POST /api/fleet-assets`

## Important commercial configuration
Seeded message rates are **sample editable values only**, based on illustrative figures. They are not confirmed current Meta/BSP tariffs or final Apprikart selling prices. Update them in the CRM after finance confirms the applicable category, provider, effective date, taxes and customer price. The API keeps provider cost and customer selling price separate.

## Production checklist before deployment
- Use managed PostgreSQL and configure TLS/SSL.
- Set a strong, unique `JWT_SECRET` in the hosting provider's secret manager.
- Set exact production `FRONTEND_URL` origins; do not use wildcard CORS.
- Add rate limiting, password reset, email verification and login lockout.
- Add automated database backups and restore testing.
- Add audit logging to sensitive mutations and review role permissions.
- Add pagination, export jobs and automated tests before importing full production data.
- Do not put `.env` or production credentials in GitHub.
