import "server-only";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ApiError } from "./errors";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export function route(handler: (request: Request) => Promise<Response>) {
  return async (request: Request): Promise<Response> => {
    try {
      return await handler(request);
    } catch (error) {
      if (error instanceof z.ZodError) return json({ error: error.issues[0]?.message ?? "Check the form fields.", code: "validation_error", fields: error.flatten().fieldErrors }, 400);
      if (error instanceof ApiError) return json({ error: error.message, code: error.code }, error.status);
      console.error("API request failed", { method: request.method, pathname: new URL(request.url).pathname, error: error instanceof Error ? error.name : "UnknownError" });
      return json({ error: "We couldn't complete that request. Please try again.", code: "server_error" }, 500);
    }
  };
}

export async function body(request: Request, maxBytes = 128 * 1024): Promise<unknown> {
  if (!request.headers.get("content-type")?.includes("application/json")) throw new ApiError(415, "Send a JSON request body.");
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, "A request body is required.");
  let size = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) { await reader.cancel(); throw new ApiError(413, "The request is too large."); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { throw new ApiError(400, "The request contains invalid JSON."); }
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const expected = new URL(process.env.NEXT_PUBLIC_APP_URL || request.url).origin;
  if ((origin && origin !== expected) || request.headers.get("sec-fetch-site") === "cross-site") throw new ApiError(403, "This request must come from the app.", "invalid_origin");
}
