"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); const data = new FormData(event.currentTarget); const result = await authClient.requestPasswordReset({ email: String(data.get("email") || ""), redirectTo: "/reset-password" }); setMessage(result.error ? result.error.message || "Could not send the reset email." : "If that email has an account, a reset link is on its way."); setBusy(false); }
  return <main className="flex min-h-screen items-center justify-center bg-[#f4f0e6] px-5"><div className="w-full max-w-md"><BrandMark /><Link href="/login" className="mb-8 mt-12 flex items-center gap-2 text-sm font-bold text-[#71877f]"><ArrowLeft className="size-4" />Back to sign in</Link><div className="panel"><p className="eyebrow">Account help</p><h1 className="mt-3 font-display text-4xl font-bold tracking-[-.05em]">Reset your password</h1><p className="mt-3 text-sm leading-6 text-[#71877f]">Enter your email and we’ll send a secure reset link.</p><form onSubmit={submit} className="mt-7 space-y-5"><label className="field-label">Email<input className="field-input" required type="email" name="email" /></label>{message && <div className="notice">{message}</div>}<button className="primary-button w-full" disabled={busy}>{busy ? <LoaderCircle className="size-4 animate-spin" /> : <>Send reset link<ArrowRight className="size-4" /></>}</button></form></div></div></main>;
}
