"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BASE_URL = "https://tech-titans-sooty.vercel.app";

export type ActionState<T = unknown> =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> }
  | { status: "success"; data: T };

type Method = "POST" | "PUT" | "PATCH" | "DELETE";

export async function mutate<T = unknown>(
  path: string,
  method: Method,
  _prevState: ActionState<T>,
  input?: FormData | Record<string, any>,
  redirectPage?: string
): Promise<ActionState<T>> {
  let payload: Record<string, any> = {};

  if (input instanceof FormData) {
    for (const [key, value] of input.entries()) {
      if (typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed !== "") {
          payload[key] = key === "email" ? trimmed.toLowerCase() : trimmed;
        }
      } else {
        payload[key] = value;
      }
    }
  } else if (input && typeof input === "object") {
    payload = input;
  }

  let result: ActionState<T>;

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(method !== "DELETE" || Object.keys(payload).length > 0
        ? { body: JSON.stringify(payload) }
        : {}),
      cache: "no-store",
    });

    let data: any = null;
    const contentType = res.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      data = await res.json();
    }
console.log("data",data)
    if (!res.ok) {
      let errorMessage = `Request failed with status ${res.status}`;
      if (typeof data?.error === "string") {
        errorMessage = data.error;
      } else if (Array.isArray(data?.message)) {
        errorMessage = data.message.join(". ");
      } else if (typeof data?.message === "string") {
        errorMessage = data.message;
      }

      return {
        status: "error",
        message: errorMessage,
        fieldErrors: data?.errors || data?.fieldErrors,
      };
    }

    result = { status: "success", data: data as T };
  } catch (error) {
   

    return {
      status: "error",
      message:
        process.env.NODE_ENV === "development" && error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
    };
  }

  const redirectTo = (result?.data as any)?.redirectTo || redirectPage;
  if (redirectTo) {
    redirect(redirectTo);
  }

  return result;
}