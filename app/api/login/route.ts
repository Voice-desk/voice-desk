import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSupabaseConfig } from "@/lib/supabase/config";

type LoginPayload = {
  email?: unknown;
  password?: unknown;
};

function normalizeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  // NOTE: This endpoint returns session tokens for API clients.
  // For browser-based clients, the session is automatically set in HTTP-only cookies.
  // API clients should store the access_token and use it in the Authorization header:
  // Authorization: Bearer <access_token>
  
  if (!getSupabaseConfig().isConfigured) {
    return NextResponse.json(
      { error: "Supabase authentication is not configured for login yet." },
      { status: 503 }
    );
  }

  let payload: LoginPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const email = normalizeString(payload.email).toLowerCase();
  const password = typeof payload.password === "string" ? payload.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Handle specific error cases
    if (error.message.includes("Invalid login credentials")) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    if (error.message.includes("Email not confirmed")) {
      return NextResponse.json(
        { error: "Please verify your email address before signing in." },
        { status: 403 }
      );
    }

    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (data.session) {
    return NextResponse.json(
      {
        message: "Login successful.",
        redirectTo: "/dashboard",
        session: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_at: data.session.expires_at,
          expires_in: data.session.expires_in,
          token_type: data.session.token_type,
        },
        user: {
          id: data.user.id,
          email: data.user.email,
          fullName: data.user.user_metadata?.full_name,
          role: data.user.user_metadata?.role,
        },
      },
      { status: 200 }
    );
  }

  return NextResponse.json(
    { error: "Unable to sign in. Please try again." },
    { status: 500 }
  );
}
