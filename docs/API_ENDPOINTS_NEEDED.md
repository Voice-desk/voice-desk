# Ringlya API routes

All application routes use Next.js App Router handlers and share code under `server/`.

| Route | Methods | Purpose |
| --- | --- | --- |
| `/api/auth/[...all]` | GET, POST | Better Auth sessions, email/password registration, verification, and password reset |
| `/api/me` | GET | Current user and workspace |
| `/api/business` | GET, PUT | Business facts, hours, services, and policies |
| `/api/knowledge` | GET, POST | List or add approved quick answers |
| `/api/knowledge/:id` | PUT, DELETE | Update or remove one quick answer |
| `/api/receptionist` | GET, PUT | Greeting, voice, transfer number/hours, and recording choice |
| `/api/receptionist/publish` | POST | Create or update the Vapi assistant |
| `/api/phone-numbers` | GET, POST | List assigned lines or reserve/import/bind an owned Twilio number |
| `/api/phone-numbers/available` | GET | List voice-capable master Twilio numbers not assigned to another workspace |
| `/api/calls` | GET, POST | Read call history or start a consent-confirmed one-off outbound call |
| `/api/calls/sync` | POST | Backfill matching call history from Vapi for the workspace |
| `/api/calls/:id` | GET | Call summary and transcript |
| `/api/calls/:id/takeover` | POST | Transfer a live call to the authenticated staff phone |
| `/api/settings` | GET, PUT | Account name and call-summary email preferences |
| `/api/onboarding` | PUT | Save four-step onboarding progress |
| `/api/webhooks/vapi` | POST | Authenticated Vapi events and function tools |
| `/api/jobs/notifications` | POST | Cron-authenticated delivery of queued call summaries |

Mutating browser routes enforce same-origin requests and validate JSON with Zod. Workspace access always comes from the authenticated session and membership table; clients never select arbitrary organization IDs.

Deferred APIs include billing, team invitations, CRM/PMS/calendar integrations, bulk outbound campaigns, analytics, and browser-based call takeover. Add one only when its workflow and provider have been selected.
