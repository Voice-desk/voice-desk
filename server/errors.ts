export class ApiError extends Error {
  constructor(public status: number, message: string, public code = "request_failed") {
    super(message);
    this.name = "ApiError";
  }
}

export function requireValue(value: string | undefined, label: string): string {
  if (!value?.trim()) throw new ApiError(503, `${label} is not configured yet.`, "not_configured");
  return value.trim();
}
