"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { signIn } from "@/lib/auth-client";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    const result = await signIn.email({
      email: String(data.get("email") || "").trim().toLowerCase(),
      password: String(data.get("password") || ""),
      rememberMe: true,
    });
    if (result.error) {
      setError(result.error.message || "We could not sign you in.");
      setLoading(false);
      return;
    }
    window.location.assign("/dashboard");
  }

  return (
    <main className="auth-shell">
      <section className="auth-story">
        <BrandMark inverse />
        <div className="max-w-lg"><p className="eyebrow text-[#b8b6dc]">Welcome back</p><h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-[-.05em] text-white sm:text-5xl">Your phone keeps working while you do.</h1><div className="mt-9 space-y-4 text-sm text-[#d0d0da]">{['AI answers first and stays on the call', 'Every request ends with a recorded outcome', 'Staff can take over an active call'].map(item => <p className="flex items-center gap-3" key={item}><span className="grid size-6 place-items-center rounded-full bg-white/10"><Check className="size-3.5 text-[#c6c3e8]" /></span>{item}</p>)}</div></div>
        <p className="text-xs text-[#9999a6]">Ringlya · autonomous call handling</p>
      </section>
      <section className="auth-form-wrap">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-[#656771]"><ArrowLeft className="size-4" />Back home</Link>
          <h2 className="font-display text-3xl font-semibold tracking-[-.045em] text-[#1d1d22]">Sign in</h2>
          <p className="mt-2 text-sm text-[#70727c]">Open your calls and receptionist settings.</p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="field-label">Email<input className="field-input" name="email" type="email" autoComplete="email" required placeholder="you@business.com" /></label>
            <label className="field-label">Password<input className="field-input" name="password" type="password" autoComplete="current-password" minLength={8} required placeholder="At least 8 characters" /></label>
            <div className="-mt-2 text-right"><Link href="/forgot-password" className="text-xs font-bold text-[#66699f]">Forgot password?</Link></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button disabled={loading} className="primary-button w-full">{loading ? <LoaderCircle className="size-4 animate-spin" /> : <>Sign in <ArrowRight className="size-4" /></>}</button>
          </form>
          <p className="mt-7 text-center text-sm text-[#70727c]">New to Ringlya? <Link className="font-bold text-[#66699f]" href="/signup">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
