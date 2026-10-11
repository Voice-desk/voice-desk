import { body, json, route, sameOrigin } from "@/server/http";
import { z } from "zod";

export const runtime = "nodejs";

const demoSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().min(5, "Tell us what you'd like Sarah to help with."),
});

export const POST = route(async (request) => {
  sameOrigin(request);
  const data = demoSchema.parse(await body(request));

  console.info("[Demo Request Received]", {
    name: data.name,
    email: data.email,
    message: data.message,
    timestamp: new Date().toISOString(),
  });

  return json({ ok: true, message: "Demo request received successfully." });
});
