"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { authClient } from "@/lib/auth-client";

export default function ResetPasswordPage() {
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); const password = String(new FormData(event.currentTarget).get("password") || ""); const token = new URLSearchParams(window.location.search).get("token") || undefined; const result = await authClient.resetPassword({ newPassword: password, token }); if (result.error) { setMessage(result.error.message || "The reset link is invalid or expired."); setBusy(false); } else window.location.assign("/login"); }
  return <main className="flex min-h-screen items-center justify-center bg-[#f4f0e6] px-5"><div className="w-full max-w-md"><BrandMark /><div className="panel mt-12"><p className="eyebrow">Secure account</p><h1 className="mt-3 font-display text-4xl font-bold tracking-[-.05em]">Choose a new password</h1><form onSubmit={submit} className="mt-7 space-y-5"><label className="field-label">New password<input className="field-input" required minLength={8} maxLength={128} type="password" name="password" autoComplete="new-password" /></label>{message && <div className="form-error">{message}</div>}<button className="primary-button w-full" disabled={busy}>{busy ? <LoaderCircle className="size-4 animate-spin" /> : "Update password"}</button></form></div></div></main>;
}
