# Voice Desk: Vapi integration plan

Vapi is the selected voice platform for the simplified redesign, replacing the earlier Retell recommendation. The first version remains four screens: Calls, Receptionist, Business details, and Settings. The AI captures booking requests; staff confirm bookings in their existing system.

Status: planning only. No Vapi account, phone number, SDK, credentials, backend route, or database migration has been provisioned by this documentation change. Provider documentation checked on 11 September 2026.

## Responsibilities

| Component | Responsibility |
| --- | --- |
| Next.js | Owner interface, configuration APIs, Vapi event/tool handler, and follow-up actions |
| Supabase | Authentication, business ownership, saved configuration, calls, requests, and processing records |
| Vapi | One assistant per business; conversation handling, configured speech/model providers, tools, and call events |
| Phone carrier | Business number, inbound routing, and supported staff transfers |
| Resend | Owner email alerts; the proposed email provider remains unchanged |
| Subscription provider | Account billing before paid launch; choose for the company's supported country |

Vapi assistants have separate model, voice, and transcriber configuration. Choose one supported combination during implementation. Vapi is the orchestration platform; a voice engine and phone carrier remain distinct configuration concepts. See the [assistant API](https://docs.vapi.ai/api-reference/assistants/create?explorer=true).

## Accounts and configuration

- A Vapi account with calling enabled and appropriate usage funding.
- A server-side Vapi private API key for assistant and phone-number management. Keep it out of browser code. See [API keys](https://docs.vapi.ai/security-and-privacy/api-keys).
- One connected phone number per business. Verify inbound calls, transfer destinations, and caller-ID behavior with the selected carrier and countries. Vapi supports [importing a Twilio number](https://docs.vapi.ai/phone-numbers/import-twilio) and other supported providers through its [phone-number API](https://docs.vapi.ai/api-reference/phone-numbers/create/). Do not assume that an arbitrary existing mobile number can be imported.
- A reachable HTTPS server URL for events and tool calls.
- A Vapi Custom Credential to authenticate requests to that URL. Use `server.credentialId`; a bearer credential is sufficient for the initial design. See [server authentication](https://docs.vapi.ai/server-url/server-authentication).
- Existing Supabase configuration and an email sending domain for follow-up alerts.

Proposed application environment names are `VAPI_API_KEY`, `VAPI_SERVER_TOKEN`, and `VAPI_SERVER_CREDENTIAL_ID`. The token is an application-generated secret configured in Vapi's Custom Credential; it is distinct from the private API key. Store each business's assistant and phone-number IDs in the database, not shared global environment variables.

The phone-number country, first supported language, and expected call volume still need to be selected before provisioning. Browser voice previews can help during development; activation must include a real telephone call and staff-transfer test.

## Configuration flow

1. Save business information, hours, FAQs, greeting, and staff handoff details in Supabase.
2. Create or update the business's Vapi assistant from those saved settings. Keep a short FAQ list in the assistant's context initially; add document retrieval only when needed.
3. Configure a function tool named `capture_request`, the built-in `transferCall` tool, and `endCall`.
4. Assign the assistant to the business's supported phone number.
5. Configure the authenticated server URL and the required `serverMessages` on the assistant. Keep tool-specific URL configuration pointed at the same handler in the first version.
6. Persist provider IDs and configuration-sync status. Mark changes ready only after Vapi accepts them; keep failures visible and retryable.
7. Test the three guest journeys and the unanswered-transfer case, then activate the business's phone routing.

Server URL precedence is tool, assistant, phone number, then account. A tool-specific URL overrides the assistant URL for the relevant tool event. See [server URL configuration](https://docs.vapi.ai/server-url/setting-server-urls).

## One Vapi-facing endpoint

Use the proposed `POST /api/webhooks/vapi` route for Vapi server messages. This replaces the earlier generic voice-webhook and standalone request-capture HTTP routes. Request capture is a function inside this handler, not an additional public endpoint.

| Message | Application behavior |
| --- | --- |
| `tool-calls` | Validate and execute `capture_request`; return a result for every tool-call ID after the request is durably saved |
| `status-update` | Upsert call progress and relevant end reasons, tolerating repeated or out-of-order updates |
| `end-of-call-report` | Persist the available transcript, recording reference if enabled, timestamps, end reason, and configured analysis; derive actual duration |
| `transfer-update` | Track transfer activity; reconcile with call/provider outcomes before declaring a successful staff connection |

These message names, the enclosing `message` object, and tool-response correlation are defined in [Vapi server events](https://docs.vapi.ai/server-url/events). A summary or analysis should be stored when configured and available; the UI must tolerate it arriving later or being absent.

`capture_request` takes the guest's name, callback contact, request kind (`booking`, `service`, or `callback`), relevant dates/time, and request details. Resolve the business from the authenticated call/assistant mapping on the server. The AI does not choose an organization ID.

Use the Vapi call ID and tool-call ID to make request creation idempotent. Return the previously saved result on delivery retries. Write an email job with the request and deliver it with retries; the agent can confirm that a request was saved without waiting for email delivery. Explain to the guest that staff must confirm availability.

Most lifecycle notifications need an acknowledgement. `tool-calls` needs a structured `results` response with the matching `toolCallId`; it cannot be treated as a fire-and-forget notification. Preserve this distinction when implementing the shared endpoint.

For the first version, assign an assistant directly to each phone number. Dynamic `assistant-request` routing and custom `knowledge-base-request` handlers are unnecessary for this design.

## Human handoff

Configure Vapi's [transfer call tool](https://docs.vapi.ai/tools/transfer-call) with the business's approved staff destination. Select and test a transfer mode that supports the required no-answer behavior with the chosen carrier.

Capture callback details and save a pending handoff request before attempting a transfer, so an unanswered or dropped transfer still leaves actionable work. Update that request when the outcome is known. A transfer-start event or `assistant-forwarded-call` end reason alone does not prove that a person answered. Carrier routing must also provide a fallback when the AI service itself is unavailable.

## Existing app APIs

Keep the previously proposed business, knowledge, receptionist, calls, requests, settings, and usage APIs. They manage Supabase records and call Vapi server-side where needed. Add the Vapi-facing handler described above; the four-screen owner experience does not change.

Existing login and registration code remains the starting point for authentication. The older [endpoint inventory](API_ENDPOINTS_NEEDED.md) covers deferred features as well as the core app.

## Proposed schema additions

| Existing or new record | Proposed addition |
| --- | --- |
| `ai_receptionists` | `orchestration_provider = 'vapi'`, `vapi_assistant_id`, configuration version/sync status, and activation state |
| `phone_numbers` | `vapi_phone_number_id`; retain the actual carrier in `provider` |
| `call_logs` | Unique `vapi_call_id`, actual start/end timestamps, provider outcome, optional summary, and relevant artifacts |
| New `call_requests` | Organization and call links, request kind/details, callback contact, follow-up state/notes, and tool-call correlation |
| Processing records | Event deduplication state and retryable email jobs |

The existing `voice_provider` field identifies a speech provider such as ElevenLabs. Do not replace every `voice_provider` or phone `provider` value with `vapi`. Preserve those distinctions and add explicit Vapi identifiers. Use a new migration when implementation starts; this plan does not alter existing schema or data.

## First implementation milestone

A real guest calls the business number, Vapi answers a saved FAQ, then captures a request through `capture_request`. The backend saves it once, an email reaches the owner, and the owner can mark it done in Calls after contacting the guest. Also prove that an unanswered staff transfer preserves callback work and that one business cannot read or modify another business's records.
