# Ringlya

Ringlya is an autonomous AI receptionist for service businesses. Vapi answers the call immediately, uses approved business facts, completes routine requests, and transfers only when a caller asks for staff, safety is urgent, authorization is required, or a staff member chooses **Take over**.

The product has four dashboard screens:

- **Calls** — inbound history, one-off outbound dialing, live calls, takeover, and completed outcomes
- **Receptionist** — voice, greeting, recording choice, and transfer phone
- **Business details** — profile, hours, services, policies, and quick knowledge
- **Settings** — account, summary emails, and automatically managed phone line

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

Open `http://localhost:3000`. The local UI and account flow need `DATABASE_URL` and `BETTER_AUTH_SECRET`. Provisioning a phone line also needs the master Twilio Account SID/Auth Token, the Vapi private key, Custom Credential ID, webhook secret, and a public HTTPS `NEXT_PUBLIC_APP_URL` that Vapi can reach.

## Twilio and Vapi setup

1. Add `TWILIO_ACCOUNT_SID` and `TWILIO_AUTH_TOKEN` for the master Twilio account that owns the phone-number inventory.
2. Create a Vapi private API key.
3. Create a bearer Custom Credential whose token matches `VAPI_WEBHOOK_SECRET`; save its ID as `VAPI_SERVER_CREDENTIAL_ID`.
4. Set `VAPI_VOICE_PROVIDER=vapi` and keep `VAPI_DEFAULT_VOICE_ID=Elliot`, or choose another supported built-in Vapi voice.
5. Apply the database schema. During onboarding, Ringlya lists only unassigned voice-capable Twilio numbers. Selecting one atomically reserves it, creates the Vapi assistant, imports the Twilio line, configures the authenticated webhook, and binds the line to the assistant.
6. Make a real test call. Verify a completed outcome, an AI-requested transfer, and staff takeover.

Call recording starts disabled. Turn it on only after implementing the disclosure and consent needed for the countries where calls are made and received.

## Pricing display

The pricing page stays in an honest “Opening soon” state until commercial terms are approved. Set `PRICING_CURRENCY_SYMBOL`, `PRICING_MONTHLY_AMOUNT`, `PRICING_INCLUDED_MINUTES`, and `PRICING_OVERAGE_PER_MINUTE` to publish the final figures without changing page code.

## Commands

```bash
npm run check
npm run build
npm run build:checked
npm run db:schema
```

`npm run build` is the low-memory production-server build and skips TypeScript analysis inside Next.js. Run `npm run build:checked` on a development or CI machine with more memory so type errors are checked before compilation. Webpack memory optimizations remain enabled for both commands.

The implementation details and routes are documented in [docs/VAPI_INTEGRATION.md](docs/VAPI_INTEGRATION.md) and [docs/API_ENDPOINTS_NEEDED.md](docs/API_ENDPOINTS_NEEDED.md). The redesign decision flow remains in [docs/project-flowchart.html](docs/project-flowchart.html).
