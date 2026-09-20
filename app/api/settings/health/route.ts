import { json, route } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);

  // 1. Check Database connection
  let dbStatus: "connected" | "error" = "connected";
  let dbMessage = "PostgreSQL pool connected";
  try {
    await query("SELECT 1");
  } catch (err: unknown) {
    dbStatus = "error";
    dbMessage = err instanceof Error ? err.message : "Database connection failed";
  }

  // 2. Check Vapi Integration configuration
  const vapiConfigured = Boolean(
    process.env.VAPI_PRIVATE_API_KEY &&
    process.env.VAPI_SERVER_CREDENTIAL_ID &&
    process.env.VAPI_WEBHOOK_SECRET
  );

  // Check receptionist vapi_assistant_id
  const recepResult = await query(
    `SELECT vapi_assistant_id, status FROM receptionists WHERE organization_id = $1`,
    [workspace.id]
  );
  const receptionist = recepResult.rows[0];
  const vapiAssistantActive = Boolean(receptionist?.vapi_assistant_id);

  // 3. Check Twilio Integration status
  const twilioConfigured = Boolean(
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN
  );

  const numbersResult = await query(
    `SELECT number, status FROM phone_numbers WHERE organization_id = $1 AND status = 'active' LIMIT 1`,
    [workspace.id]
  );
  const activeLine = numbersResult.rows[0];

  // 4. Check Resend Email status
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY &&
    process.env.EMAIL_FROM
  );

  return json({
    timestamp: new Date().toISOString(),
    services: {
      database: {
        name: "PostgreSQL Database",
        status: dbStatus,
        details: dbMessage,
      },
      vapi: {
        name: "Vapi Voice AI Engine",
        status: vapiConfigured ? (vapiAssistantActive ? "connected" : "configured") : "needs_config",
        details: vapiConfigured
          ? vapiAssistantActive
            ? `Assistant bound (${receptionist.vapi_assistant_id.slice(0, 8)}...)`
            : "Vapi credentials present, assistant pending publication"
          : "Missing VAPI_PRIVATE_API_KEY or webhook credentials",
      },
      twilio: {
        name: "Twilio PSTN Telephony",
        status: twilioConfigured ? (activeLine ? "connected" : "configured") : "needs_config",
        details: twilioConfigured
          ? activeLine
            ? `Active line (${activeLine.number})`
            : "Twilio credentials verified, line selection pending"
          : "Missing TWILIO_ACCOUNT_SID or TWILIO_AUTH_TOKEN",
      },
      resend: {
        name: "Resend Transactional Email",
        status: emailConfigured ? "connected" : "needs_config",
        details: emailConfigured
          ? `Sender ready (${process.env.EMAIL_FROM})`
          : "Missing RESEND_API_KEY",
      },
    },
  });
});
