# Contributing to Ringlya

Use Node.js 20+, npm, and PostgreSQL 15+.

```bash
npm install
cp .env.example .env.local
npm run db:schema
npm run dev
```

Keep product changes within the four-screen flow unless a new screen is justified by a distinct user job. Put database and provider logic under `server/`; route handlers should authenticate, validate, and delegate. Browser code must never receive `DATABASE_URL`, `VAPI_PRIVATE_API_KEY`, `VAPI_WEBHOOK_SECRET`, `BETTER_AUTH_SECRET`, `RESEND_API_KEY`, or Vapi live-control URLs.

Before submitting a change, run:

```bash
npm run check
npm run build
```

Do not add example claims, prices, customer names, certifications, or integration results that have not been approved and verified.
