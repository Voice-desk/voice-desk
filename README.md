# Ringlya

Ringlya is an autonomous AI receptionist for service businesses. Vapi answers the call immediately, uses approved business facts, completes routine requests, and transfers only when a caller asks for staff, safety is urgent, authorization is required, or a staff member chooses **Take over**.

The product has four dashboard screens:

- **Calls** — live call, takeover action, and completed outcomes
- **Receptionist** — voice, greeting, recording choice, and transfer phone
- **Business details** — profile, hours, services, policies, and quick knowledge
- **Settings** — account, summary emails, and Vapi phone number

The public site includes the redesigned product story at `/` and the launch pricing model at `/pricing`.

## Stack

- Next.js App Router and Next API routes
- Standalone PostgreSQL with `pg`
- Better Auth with database-backed sessions
- Vapi assistants, server events, and live call control
- Resend for queued call-summary and account emails

Supabase, Retell, mock call queues, fake analytics, and the former admin console are not part of this build.

## Local setup

Requirements: Node.js 20+, npm, and PostgreSQL 15+.

```bash
npm install
cp .env.example .env.local
createdb ringlya
npm run db:schema
npm run dev
```

Open `http://localhost:3000`. The local UI and account flow need `DATABASE_URL` and `BETTER_AUTH_SECRET`. Publishing a receptionist also needs the Vapi private key, Custom Credential ID, webhook secret, and a public HTTPS `NEXT_PUBLIC_APP_URL` that Vapi can reach.

## Vapi setup

1. Create a Vapi private API key.
2. Create a bearer Custom Credential whose token matches `VAPI_WEBHOOK_SECRET`; save its ID as `VAPI_SERVER_CREDENTIAL_ID`.
3. Add a supported voice in Vapi and enter its ID during onboarding.
4. Create or import a Vapi phone number, then enter its phone-number ID and E.164 number in onboarding.
5. Publish the receptionist. Ringlya creates the assistant, configures the authenticated webhook, enables live control, and attaches the phone number.
6. Make a real test call. Verify a completed outcome, an AI-requested transfer, and staff takeover.

Call recording starts disabled. Turn it on only after implementing the disclosure and consent needed for the countries where calls are made and received.

## Pricing display

The pricing page stays in an honest “Opening soon” state until commercial terms are approved. Set `PRICING_CURRENCY_SYMBOL`, `PRICING_MONTHLY_AMOUNT`, `PRICING_INCLUDED_MINUTES`, and `PRICING_OVERAGE_PER_MINUTE` to publish the final figures without changing page code.

## Commands

```bash
npm run check
npm run build
npm run db:schema
```

The implementation details and routes are documented in [docs/VAPI_INTEGRATION.md](docs/VAPI_INTEGRATION.md) and [docs/API_ENDPOINTS_NEEDED.md](docs/API_ENDPOINTS_NEEDED.md). The redesign decision flow remains in [docs/project-flowchart.html](docs/project-flowchart.html).
