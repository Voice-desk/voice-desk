import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type RegisterPayload = {
  businessName?: unknown;
  fullName?: unknown;
  email?: unknown;
  password?: unknown;
  phone?: unknown;
  role?: unknown;
};

const ALLOWED_SIGNUP_ROLES = new Set([
  "owner",
  "manager",
  "frontdesk",
  "it",
  "other",
]);

function normalizeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project") ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.json(
      { error: "Supabase authentication is not configured for registration yet." },
      { status: 503 }
    );
  }

  let payload: RegisterPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const businessName = normalizeString(payload.businessName);
  const fullName = normalizeString(payload.fullName);
  const email = normalizeString(payload.email).toLowerCase();
  const password = typeof payload.password === "string" ? payload.password : "";
  const phone = normalizeString(payload.phone);
  const role = normalizeString(payload.role) || "owner";

  if (!businessName || !fullName || !email || !password) {
    return NextResponse.json(
      { error: "Business name, full name, email, and password are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters long." },
      { status: 400 }
    );
  }

  if (!ALLOWED_SIGNUP_ROLES.has(role)) {
    return NextResponse.json(
      { error: "Please choose a valid signup role." },
      { status: 400 }
    );
  }

  const supabase = await createClient();
  const origin = new URL(request.url).origin;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        organization_name: businessName,
        role,
        phone,
      },
      emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
    },
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (data.session) {
    return NextResponse.json(
      {
        message: "Account created successfully.",
        redirectTo: "/dashboard",
        requiresEmailVerification: false,
      },
      { status: 201 }
    );
  }

  return NextResponse.json(
    {
      message: "Account created. Check your email to verify your account before signing in.",
      requiresEmailVerification: true,
    },
    { status: 201 }
  );
}
