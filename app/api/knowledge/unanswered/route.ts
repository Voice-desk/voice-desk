import { json, route } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";

export const runtime = "nodejs";

export const GET = route(async request => {
  const { workspace } = await requireWorkspace(request);

  // Fetch calls where AI indicated a gap or unanswered question
  const callsRes = await query<{
    id: string;
    vapi_call_id: string;
    caller_name: string;
    phone_number: string;
    intent: string | null;
    summary: string | null;
    transcript: string | null;
    created_at: string;
  }>(
    `SELECT id, vapi_call_id, caller_name, phone_number, intent, summary, transcript, created_at
     FROM calls
     WHERE organization_id = $1
       AND (
         transcript ILIKE '%don''t have%' OR
         transcript ILIKE '%not sure%' OR
         transcript ILIKE '%don''t know%' OR
         transcript ILIKE '%can''t answer%' OR
         transcript ILIKE '%check with staff%' OR
         summary ILIKE '%unanswered%' OR
         summary ILIKE '%unknown%' OR
         summary ILIKE '%asked about%'
       )
     ORDER BY created_at DESC LIMIT 20`,
    [workspace.id],
  );

  // Fetch existing knowledge entry titles to filter out questions that have ALREADY been answered
  const kbRes = await query<{ title: string }>(
    `SELECT title FROM knowledge_entries WHERE organization_id = $1`,
    [workspace.id],
  );

  const existingTitles = new Set(kbRes.rows.map(r => r.title.toLowerCase().trim()));

  const items: Array<{
    id: string;
    call_id: string;
    question: string;
    caller_name: string;
    phone_number: string;
    suggested_category: "General" | "Hours" | "Services" | "Policies";
    created_at: string;
  }> = [];

  for (const call of callsRes.rows) {
    const text = call.transcript || call.summary || "";
    const lines = text.split("\n");

    let question = call.intent || "Caller asked an unanswered question";

    for (const line of lines) {
      if (/user:|caller:/i.test(line) && line.includes("?")) {
        const extracted = line.replace(/^(user|caller):/i, "").trim();
        if (extracted.length > 5) {
          question = extracted;
          break;
        }
      }
    }

    if (existingTitles.has(question.toLowerCase().trim())) continue;

    const lowerQ = question.toLowerCase();
    const suggested_category: "General" | "Hours" | "Services" | "Policies" =
      /hour|open|close|schedule/.test(lowerQ) ? "Hours" :
      /service|price|cost|fee|rate/.test(lowerQ) ? "Services" :
      /policy|refund|cancel|pet|rule/.test(lowerQ) ? "Policies" : "General";

    items.push({
      id: `unanswered-${call.id}`,
      call_id: call.id,
      question,
      caller_name: call.caller_name,
      phone_number: call.phone_number,
      suggested_category,
      created_at: String(call.created_at),
    });
  }

  // If no live calls have gaps yet, include a helpful demonstration item for new users
  if (items.length === 0) {
    items.push({
      id: "demo-unanswered-1",
      call_id: "demo",
      question: "Do you have wheelchair accessible entrances?",
      caller_name: "John Davis",
      phone_number: "+1 (555) 987-6543",
      suggested_category: "Services",
      created_at: new Date().toISOString(),
    });
  }

  return json({ items });
});
