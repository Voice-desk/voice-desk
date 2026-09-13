import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { ApiError } from "../errors";

const object = z.record(z.string(), z.unknown());
export const eventSchema = z.object({ message: z.object({
  type: z.string().min(1),
  call: object.optional(),
}).passthrough() });

export function authenticateVapi(authorization: string | null, secret: string | undefined): boolean {
  if (!secret || !authorization?.startsWith("Bearer ")) return false;
  const expected = Buffer.from(secret), actual = Buffer.from(authorization.slice(7));
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function asRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export function asText(value: unknown, max = 100_000): string | null {
  return typeof value === "string" ? value.slice(0, max) : null;
}

export function toolCalls(message: Record<string, unknown>) {
  const tools = Array.isArray(message.toolCallList) ? message.toolCallList : [];
  if (tools.length > 10) throw new ApiError(400, "Too many tool calls.");
  return tools.map(value => {
    const item = asRecord(value), fn = asRecord(item.function);
    const id = asText(item.id, 200), name = asText(fn.name ?? item.name, 100);
    if (!id || !name) throw new ApiError(400, "Tool calls require an ID and a name.");
    const raw = fn.arguments ?? item.arguments ?? item.parameters ?? {};
    let parameters: unknown = raw;
    if (typeof raw === "string") {
      try { parameters = JSON.parse(raw); } catch { throw new ApiError(400, "Invalid tool arguments."); }
    }
    return { id, name, parameters };
  });
}

export function eventKey(callId: string, message: Record<string, unknown>) {
  return createHash("sha256").update(JSON.stringify([callId, message])).digest("hex");
}

export function callUpdate(message: Record<string, unknown>) {
  const call = asRecord(message.call), artifact = asRecord(message.artifact ?? call.artifact), customer = asRecord(call.customer);
  const analysis = asRecord(message.analysis ?? call.analysis);
  const reason = asText(message.endedReason ?? call.endedReason, 200);
  const started = asText(call.startedAt ?? message.startedAt), ended = asText(call.endedAt ?? message.endedAt);
  const duration = started && ended ? Math.max(0, Math.round((Date.parse(ended) - Date.parse(started)) / 1000)) : null;
  const final = message.type === "end-of-call-report" || message.status === "ended";
  const missed = Boolean(reason && /no-answer|did-not-answer|busy|failed-to-connect|customer-did-not-answer|dial-failed/.test(reason));
  // A forwarded call indicates an attempt, not proof that a staff member answered.
  const status = message.type === "transfer-update"
    ? "transferred"
    : final
      ? (missed ? "missed" : reason?.includes("error") ? "failed" : reason?.includes("forwarded") ? "transfer_attempted" : "completed")
      : "in_progress";
  return {
    caller_name: asText(customer.name, 120) ?? "Unknown guest",
    phone_number: asText(customer.number, 40) ?? "Withheld",
    direction: call.type === "outboundPhoneCall" ? "outbound" : "inbound",
    status,
    event_rank: message.type === "end-of-call-report" ? 4 : final ? 3 : message.type === "transfer-update" ? 2 : 1,
    started_at: started && Number.isFinite(Date.parse(started)) ? started : null,
    ended_at: ended && Number.isFinite(Date.parse(ended)) ? ended : null,
    duration_seconds: duration !== null && Number.isFinite(duration) ? duration : null,
    transcript: asText(artifact.transcript ?? message.transcript ?? call.transcript),
    summary: asText(analysis.summary ?? message.summary ?? call.summary, 5000),
    ended_reason: reason,
  };
}
