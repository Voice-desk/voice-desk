import "server-only";
import { ApiError, requireValue } from "./errors";

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character] || character);
}

export async function sendCallSummary(input: {
  idempotencyKey: string;
  to: string;
  callerName: string;
  phone: string;
  summary: string;
  status: string;
  startedAt: string;
}) {
  const key = requireValue(process.env.RESEND_API_KEY, "Email service");
  const from = requireValue(process.env.EMAIL_FROM, "Sender email");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": input.idempotencyKey },
    body: JSON.stringify({
      from,
      to: [input.to],
      subject: `Call summary · ${input.callerName}`,
      html: `<div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:auto;color:#17211b"><h1 style="font-size:24px">Your call is handled</h1><p>Ringlya completed a call and saved the result.</p><div style="background:#f3f6f1;border-radius:16px;padding:20px"><p><strong>Caller:</strong> ${escapeHtml(input.callerName)} (${escapeHtml(input.phone)})</p><p><strong>Status:</strong> ${escapeHtml(input.status)}</p><p><strong>Started:</strong> ${escapeHtml(input.startedAt)}</p><p><strong>Summary:</strong><br>${escapeHtml(input.summary || "No summary was produced.")}</p></div></div>`,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new ApiError(502, "The email provider rejected the notification.", "email_failed");
}

export async function sendAccountEmail(input: { to: string; subject: string; heading: string; message: string; action: string; url: string }) {
  const key = requireValue(process.env.RESEND_API_KEY, "Email service");
  const from = requireValue(process.env.EMAIL_FROM, "Sender email");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [input.to], subject: input.subject, html: `<div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:auto;color:#173e33"><h1>${escapeHtml(input.heading)}</h1><p>${escapeHtml(input.message)}</p><p><a href="${escapeHtml(input.url)}" style="display:inline-block;background:#e87654;color:white;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:700">${escapeHtml(input.action)}</a></p><p style="color:#71877f;font-size:12px">If you did not request this, you can ignore this email.</p></div>` }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new ApiError(502, "The email provider rejected the account email.", "email_failed");
}
