import { NextResponse } from "next/server";

const SARAH_INSTRUCTIONS = `You are Sarah, a warm, capable AI receptionist for Ringlya.
Keep every reply natural, helpful, and under 45 words. Ask at most one question at a time.
Never invent business hours, prices, availability, or policies. If a fact is missing, say so and offer to take a message or transfer the caller.
You are speaking on a phone call, so do not use markdown, lists, emojis, or stage directions.`;

function localDemoReply(transcript: string) {
  const normalized = transcript.toLowerCase();
  if (normalized.includes("hour") || normalized.includes("open")) {
    return "I can help with opening hours. Which day are you planning to visit?";
  }
  if (normalized.includes("book") || normalized.includes("appointment") || normalized.includes("table")) {
    return "Absolutely. What day and time would work best for you?";
  }
  if (normalized.includes("human") || normalized.includes("person") || normalized.includes("staff")) {
    return "Of course. I can connect you with a team member. May I have your name first?";
  }
  return "Thanks for explaining that. I can help capture the details. What is the best name for the request?";
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { transcript?: unknown } | null;
  const transcript = typeof body?.transcript === "string" ? body.transcript.trim() : "";

  if (!transcript || transcript.length > 2000) {
    return NextResponse.json({ error: "A transcript between 1 and 2,000 characters is required." }, { status: 400 });
  }

  const apiKey = process.env.SARAH_LLM_API_KEY ?? process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: localDemoReply(transcript), source: "local-demo" });
  }

  try {
    const response = await fetch(process.env.SARAH_LLM_URL ?? "https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.SARAH_LLM_MODEL ?? process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        instructions: SARAH_INSTRUCTIONS,
        input: transcript,
        max_output_tokens: 100,
      }),
      cache: "no-store",
    });

    if (!response.ok) throw new Error(`LLM request failed with ${response.status}`);
    const data = (await response.json()) as {
      output_text?: string;
      output?: Array<{ content?: Array<{ text?: string }> }>;
    };
    const reply = data.output_text?.trim() ?? data.output?.flatMap((item) => item.content ?? []).map((item) => item.text ?? "").join(" ").trim();
    if (!reply) throw new Error("LLM returned an empty reply");

    return NextResponse.json({ reply, source: "llm" });
  } catch (error) {
    console.error("Sarah chat fallback:", error);
    return NextResponse.json({ reply: localDemoReply(transcript), source: "local-fallback" });
  }
}
