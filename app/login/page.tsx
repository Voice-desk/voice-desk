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
        <div className="max-w-lg"><p className="eyebrow text-[#91cfb3]">Welcome back</p><h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-[-.055em] text-[#fbf7ed] sm:text-6xl">Your phone keeps working while you do.</h1><div className="mt-9 space-y-4 text-sm text-[#c3d5cd]">{['AI answers first and stays on the call', 'Every request ends with a recorded outcome', 'Staff can take over an active call'].map(item => <p className="flex items-center gap-3" key={item}><span className="grid size-6 place-items-center rounded-full bg-white/10"><Check className="size-3.5 text-[#f4aa78]" /></span>{item}</p>)}</div></div>
        <p className="text-xs text-[#819f92]">Ringlya · autonomous call handling</p>
      </section>
      <section className="auth-form-wrap">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-[#607970]"><ArrowLeft className="size-4" />Back home</Link>
          <h2 className="font-display text-4xl font-bold tracking-[-.05em] text-[#173e33]">Sign in</h2>
          <p className="mt-2 text-sm text-[#71877f]">Open your calls and receptionist settings.</p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="field-label">Email<input className="field-input" name="email" type="email" autoComplete="email" required placeholder="you@business.com" /></label>
            <label className="field-label">Password<input className="field-input" name="password" type="password" autoComplete="current-password" minLength={8} required placeholder="At least 8 characters" /></label>
            <div className="-mt-2 text-right"><Link href="/forgot-password" className="text-xs font-bold text-[#d86647]">Forgot password?</Link></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button disabled={loading} className="primary-button w-full">{loading ? <LoaderCircle className="size-4 animate-spin" /> : <>Sign in <ArrowRight className="size-4" /></>}</button>
          </form>
          <p className="mt-7 text-center text-sm text-[#71877f]">New to Ringlya? <Link className="font-bold text-[#d86647]" href="/signup">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
