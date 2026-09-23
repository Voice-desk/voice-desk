import { body, json, route, sameOrigin } from "@/server/http";
import { query } from "@/server/db";
import { requireWorkspace } from "@/server/session";
import { isWithinHours } from "@/server/validation";

export const runtime = "nodejs";

export const POST = route(async request => {
  sameOrigin(request);
  const { workspace } = await requireWorkspace(request);
  const rawBody = (await body(request)) as Record<string, unknown>;
  const userMsg = typeof rawBody.message === "string" ? rawBody.message.trim() : "";
  const simulateAfterHours = typeof rawBody.simulateAfterHours === "boolean" ? rawBody.simulateAfterHours : undefined;

  if (!userMsg) {
    return json({ error: "Message is required." }, 400);
  }

  // Fetch organization, receptionist, and knowledge base entries
  const [orgRes, recRes, kbRes] = await Promise.all([
    query<{
      name: string;
      description: string;
      services: string;
      policies: string;
      opening_hours: Array<{ day: number; open: boolean; from: string; to: string }>;
      timezone: string;
    }>(
      `SELECT name, description, services, policies, opening_hours, COALESCE(timezone, 'UTC') as timezone
       FROM organizations WHERE id = $1`,
      [workspace.id],
    ),
    query<{
      name: string;
      greeting_message: string;
      after_hours_enabled: boolean;
      after_hours_greeting: string;
      after_hours_behavior: string;
    }>(
      `SELECT name, greeting_message, after_hours_enabled, after_hours_greeting, after_hours_behavior
       FROM receptionists WHERE organization_id = $1`,
      [workspace.id],
    ),
    query<{
      id: string;
      title: string;
      content: string;
      category: string;
    }>(
      `SELECT id, title, content, category FROM knowledge_entries
       WHERE organization_id = $1 AND is_published = true`,
      [workspace.id],
    ),
  ]);

  const org = orgRes.rows[0];
  const rec = recRes.rows[0];
  const kbEntries = kbRes.rows;

  const isNight = simulateAfterHours ?? (rec.after_hours_enabled && !isWithinHours(org.opening_hours, org.timezone));

  const lowerMsg = userMsg.toLowerCase();

  // 1. Initial Greeting test
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)/.test(lowerMsg) && userMsg.split(" ").length < 4) {
    const greeting = isNight && rec.after_hours_enabled
      ? rec.after_hours_greeting
      : rec.greeting_message;
    return json({
      response: greeting,
      is_after_hours: isNight,
      matched_source: isNight ? "After-Hours Greeting" : "Daytime Greeting",
    });
  }

  // 2. Knowledge Base Matching
  for (const entry of kbEntries) {
    const titleWords = entry.title.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const matchesTitle = titleWords.some(w => lowerMsg.includes(w));
    if (matchesTitle || lowerMsg.includes(entry.title.toLowerCase())) {
      return json({
        response: `Based on our ${entry.category} knowledge: ${entry.content}`,
        is_after_hours: isNight,
        matched_kb: entry.title,
        category: entry.category,
      });
    }
  }

  // 3. Business Facts (Services / Hours / Policies)
  if (/hour|open|close|schedule|time/.test(lowerMsg)) {
    return json({
      response: `Here are our opening hours: ${org.opening_hours.map(h => h.open ? `${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][h.day]}: ${h.from}-${h.to}` : `${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][h.day]}: Closed`).join(", ")}.`,
      is_after_hours: isNight,
      matched_source: "Business Hours Profile",
    });
  }

  if (/service|price|cost|rate|fee|offering/.test(lowerMsg) && org.services) {
    return json({
      response: `Here is our current service information: ${org.services}`,
      is_after_hours: isNight,
      matched_source: "Services & Prices",
    });
  }

  if (/policy|cancel|refund|rule|arrival|pet/.test(lowerMsg) && org.policies) {
    return json({
      response: `Our business policy is: ${org.policies}`,
      is_after_hours: isNight,
      matched_source: "Business Policies",
    });
  }

  // 4. Unanswered / Fallback Detection
  const fallback = isNight
    ? `I don't have information on "${userMsg}". Since it is after business hours, I can record your request so our staff can follow up with you first thing tomorrow.`
    : `I don't have information on "${userMsg}" in our knowledge base right now. Let me pass this request to our team so we can assist you.`;

  return json({
    response: fallback,
    is_after_hours: isNight,
    unanswered: true,
    suggested_topic: userMsg,
  });
});
