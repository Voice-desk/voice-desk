import "server-only";
import type { PoolClient } from "pg";
import { query, transaction } from "./db";
import { ApiError } from "./errors";
import { getOwnedVoiceNumber, listOwnedVoiceNumbers, twilioCredentials } from "./twilio/client";
import { syncAssistant } from "./vapi/assistant";
import { vapi, vapiServer } from "./vapi/client";

type LocalPhoneNumber = {
  id: string;
  organization_id: string;
  twilio_phone_number_sid: string | null;
  vapi_phone_number_id: string | null;
  number: string;
  label: string;
  status: string;
};

type VapiPhoneNumber = {
  id: string;
  number?: string;
  assistantId?: string | null;
  provider?: string;
};

function normalizedNumber(value: string | undefined) {
  return (value ?? "").replace(/[^+\d]/g, "");
}

async function listVapiPhoneNumbers() {
  const response = await vapi<VapiPhoneNumber[] | { results?: VapiPhoneNumber[] }>("/phone-number?limit=1000");
  return Array.isArray(response) ? response : response.results ?? [];
}

export async function availablePhoneNumbers(organizationId: string) {
  const [twilioNumbers, localResult, assistantResult, vapiNumbers] = await Promise.all([
    listOwnedVoiceNumbers(),
    query<LocalPhoneNumber>(
      `SELECT id, organization_id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status
       FROM phone_numbers`,
    ),
    query<{ organization_id: string; vapi_assistant_id: string }>(
      `SELECT organization_id, vapi_assistant_id FROM receptionists
       WHERE vapi_assistant_id IS NOT NULL`,
    ),
    listVapiPhoneNumbers(),
  ]);

  const localBySid = new Map(localResult.rows.filter(row => row.twilio_phone_number_sid).map(row => [row.twilio_phone_number_sid, row]));
  const vapiByNumber = new Map(vapiNumbers.filter(row => row.number).map(row => [normalizedNumber(row.number), row]));
  const workspaceByAssistant = new Map(assistantResult.rows.map(row => [row.vapi_assistant_id, row.organization_id]));

  return twilioNumbers.flatMap(number => {
    const local = localBySid.get(number.sid);
    const imported = vapiByNumber.get(normalizedNumber(number.phone_number));
    const belongsToWorkspace = local?.organization_id === organizationId;
    const attachedWorkspace = imported?.assistantId ? workspaceByAssistant.get(imported.assistantId) : undefined;
    if (local && !belongsToWorkspace) return [];
    if (!belongsToWorkspace && attachedWorkspace && attachedWorkspace !== organizationId) return [];
    return [{
      twilio_phone_number_sid: number.sid,
      number: number.phone_number,
      label: number.friendly_name || number.phone_number,
      capabilities: {
        voice: number.capabilities?.voice !== false,
        sms: Boolean(number.capabilities?.sms),
      },
      selected: belongsToWorkspace,
      status: belongsToWorkspace ? local.status : "available",
    }];
  });
}

async function reserveNumber(client: PoolClient, organizationId: string, sid: string, number: string, label: string) {
  await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [organizationId]);
  const current = await client.query<LocalPhoneNumber>(
    `SELECT id, organization_id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status
     FROM phone_numbers WHERE organization_id = $1 ORDER BY created_at LIMIT 1`,
    [organizationId],
  );
  if (current.rows[0] && current.rows[0].twilio_phone_number_sid !== sid) {
    throw new ApiError(409, "This workspace already has a phone number.", "workspace_phone_exists");
  }
  if (current.rows[0]) return current.rows[0];

  const inserted = await client.query<LocalPhoneNumber>(
    `INSERT INTO phone_numbers
       (organization_id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status)
     VALUES ($1, $2, NULL, $3, $4, 'pending')
     ON CONFLICT (twilio_phone_number_sid) DO NOTHING
     RETURNING id, organization_id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status`,
    [organizationId, sid, number, label],
  );
  if (inserted.rows[0]) return inserted.rows[0];
  throw new ApiError(409, "That phone number was just selected by another workspace. Choose another one.", "phone_number_in_use");
}

export async function provisionPhoneNumber(organizationId: string, twilioSid: string, requestedLabel: string) {
  const owned = await getOwnedVoiceNumber(twilioSid);
  const label = (requestedLabel.trim() || owned.friendly_name || "Main line").slice(0, 80);
  await transaction(client => reserveNumber(client, organizationId, owned.sid, owned.phone_number, label));

  try {
    const assistant = await syncAssistant(organizationId);
    const importedNumbers = await listVapiPhoneNumbers();
    const imported = importedNumbers.find(item => normalizedNumber(item.number) === normalizedNumber(owned.phone_number));
    let phone: VapiPhoneNumber;

    if (imported) {
      if (imported.assistantId && imported.assistantId !== assistant.id) {
        const attachedWorkspace = await query<{ organization_id: string }>(
          `SELECT organization_id FROM receptionists WHERE vapi_assistant_id = $1 LIMIT 1`,
          [imported.assistantId],
        );
        if (attachedWorkspace.rows[0]?.organization_id && attachedWorkspace.rows[0].organization_id !== organizationId) {
          throw new ApiError(409, "That phone number is already assigned to another workspace.", "phone_number_in_use");
        }
      }
      phone = await vapi<VapiPhoneNumber>(`/phone-number/${encodeURIComponent(imported.id)}`, "PATCH", {
        assistantId: assistant.id,
        server: vapiServer(),
      });
    } else {
      const { accountSid, authToken } = twilioCredentials();
      phone = await vapi<VapiPhoneNumber>("/phone-number", "POST", {
        provider: "twilio",
        number: owned.phone_number,
        twilioAccountSid: accountSid,
        twilioAuthToken: authToken,
        smsEnabled: false,
        name: `${label} · Ringlya`.slice(0, 40),
        assistantId: assistant.id,
        server: vapiServer(),
      });
    }

    const result = await query<LocalPhoneNumber>(
      `UPDATE phone_numbers
       SET vapi_phone_number_id = $3, number = $4, label = $5, status = 'active'
       WHERE organization_id = $1 AND twilio_phone_number_sid = $2
       RETURNING id, organization_id, twilio_phone_number_sid, vapi_phone_number_id, number, label, status`,
      [organizationId, owned.sid, phone.id, owned.phone_number, label],
    );
    return result.rows[0];
  } catch (error) {
    await query(
      `UPDATE phone_numbers SET status = 'error'
       WHERE organization_id = $1 AND twilio_phone_number_sid = $2`,
      [organizationId, owned.sid],
    );
    throw error;
  }
}
