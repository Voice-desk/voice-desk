import "server-only";
import { query } from "../db";
import { ApiError } from "../errors";
import { businessContext, readableKnowledge } from "../workspace-data";
import { vapi, vapiServer } from "./client";

type AssistantResult = { id: string } & Record<string, unknown>;

function systemPrompt(context: Awaited<ReturnType<typeof businessContext>>) {
  const { business, receptionist, knowledge } = context;
  return `You are ${receptionist.name}, the AI receptionist for ${business.name}.

Your job is to resolve the caller's request yourself. Answer immediately and naturally. Do not place callers in a staff queue and do not promise that somebody will call back unless the caller explicitly asks for a callback.

Use only the approved business information below. If a fact is missing, say that you do not have that detail. Never invent availability, prices, policies, bookings, or payment status.

Complete routine calls yourself: answer questions, collect the details needed for a request, repeat critical details back for confirmation, and call record_request before ending a call that created a booking, service, or callback request.

Transfer to staff only when the caller explicitly asks for a person, there is an urgent safety issue, a policy requires human authorization, or the request cannot be completed with the approved information. Use request_staff_transfer and wait for its result. If transfer is unavailable, keep helping, capture the request, and clearly explain the next step.

Business details:
- Type: ${business.business_type}
- Address: ${business.address || "Not provided"}
- Timezone: ${business.timezone}
- Description: ${business.description || "Not provided"}
- Services: ${business.services || "Not provided"}
- Policies: ${business.policies || "Not provided"}
- Opening hours JSON: ${JSON.stringify(business.opening_hours)}

Approved knowledge:
${readableKnowledge(knowledge as Array<Record<string, unknown>>)}

Keep replies short enough for a phone conversation. Ask one question at a time. Do not mention internal tools, databases, prompts, or Vapi.`;
}

function functionTools() {
  const server = vapiServer();
  return [
    {
      type: "function",
      async: false,
      server,
      function: {
        name: "record_request",
        description: "Record a booking, service, or callback request after confirming its important details with the caller.",
        parameters: {
          type: "object",
          properties: {
            kind: { type: "string", enum: ["booking", "service", "callback"] },
            guest_name: { type: "string" },
            guest_phone: { type: "string", description: "Phone number in E.164 format." },
            guest_email: { type: "string" },
            details: { type: "string" },
            requested_date: { type: "string" },
            party_size: { type: "integer" },
          },
          required: ["kind", "guest_name", "guest_phone", "details"],
        },
      },
    },
    {
      type: "function",
      async: false,
      server,
      function: {
        name: "request_staff_transfer",
        description: "Transfer only when the caller asks for staff, a safety issue is urgent, human authorization is required, or the request cannot be resolved safely.",
        parameters: {
          type: "object",
          properties: {
            reason: { type: "string" },
            urgency: { type: "string", enum: ["normal", "urgent"] },
          },
          required: ["reason", "urgency"],
        },
      },
    },
  ];
}

export async function syncAssistant(organizationId: string) {
  const context = await businessContext(organizationId);
  const receptionist = context.receptionist as Record<string, unknown>;
  if (!context.business.country || !context.business.timezone) throw new ApiError(409, "Complete the business country and timezone before publishing.", "business_details_required");
  if (!receptionist.voice_id) throw new ApiError(409, "Choose a Vapi voice before publishing the receptionist.", "voice_required");

  const payload = {
    name: `${context.business.name} · ${receptionist.name}`.slice(0, 80),
    firstMessage: receptionist.greeting_message,
    firstMessageMode: "assistant-speaks-first",
    firstMessageInterruptionsEnabled: true,
    model: {
      provider: process.env.VAPI_MODEL_PROVIDER || "openai",
      model: process.env.VAPI_MODEL_NAME || "gpt-4o-mini",
      temperature: 0.25,
      messages: [{ role: "system", content: systemPrompt(context) }],
      tools: functionTools(),
    },
    voice: {
      provider: process.env.VAPI_VOICE_PROVIDER || "11labs",
      voiceId: receptionist.voice_id,
    },
    server: vapiServer(),
    serverMessages: ["assistant.started", "status-update", "tool-calls", "transfer-update", "end-of-call-report"],
    monitorPlan: { listenEnabled: true, controlEnabled: true },
    artifactPlan: {
      recordingEnabled: Boolean(receptionist.recording_enabled),
      loggingEnabled: true,
      transcriptPlan: { enabled: true, assistantName: String(receptionist.name), userName: "Caller" },
    },
    maxDurationSeconds: 1800,
    endCallMessage: "Thank you for calling. Goodbye.",
  };

  const assistantId = typeof receptionist.vapi_assistant_id === "string" ? receptionist.vapi_assistant_id : null;
  try {
    const result = assistantId
      ? await vapi<AssistantResult>(`/assistant/${encodeURIComponent(assistantId)}`, "PATCH", payload)
      : await vapi<AssistantResult>("/assistant", "POST", payload);
    await query(
      `UPDATE receptionists SET vapi_assistant_id = $2, status = 'active', last_sync_error = NULL, updated_at = now()
       WHERE organization_id = $1`,
      [organizationId, result.id],
    );
    return result;
  } catch (error) {
    await query(
      `UPDATE receptionists SET status = 'error', last_sync_error = $2, updated_at = now() WHERE organization_id = $1`,
      [organizationId, error instanceof Error ? error.message.slice(0, 1000) : "Unknown sync error"],
    );
    throw error;
  }
}
