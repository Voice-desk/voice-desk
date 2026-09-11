"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import { signUp } from "@/lib/auth-client";

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    setSuccess("");
    const result = await signUp.email({
      name: String(data.get("name") || "").trim(),
      businessName: String(data.get("businessName") || "").trim(),
      email: String(data.get("email") || "").trim().toLowerCase(),
      password: String(data.get("password") || ""),
    });
    if (result.error) {
      setError(result.error.message || "We could not create your account.");
      setLoading(false);
      return;
    }
    if (!result.data?.token) {
      setSuccess("Check your email to verify your account, then sign in to continue setup.");
      setLoading(false);
      return;
    }
    window.location.assign("/onboarding");
  }

  return (
    <main className="auth-shell">
      <section className="auth-story">
        <BrandMark inverse />
        <div className="max-w-lg"><p className="eyebrow text-[#91cfb3]">Four-step setup</p><h1 className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-[-.055em] text-[#fbf7ed] sm:text-6xl">Teach it once. Let it answer every time.</h1><div className="mt-9 space-y-4 text-sm text-[#c3d5cd]">{['Add your business facts', 'Choose the voice and greeting', 'Connect a Vapi phone number'].map(item => <p className="flex items-center gap-3" key={item}><span className="grid size-6 place-items-center rounded-full bg-white/10"><Check className="size-3.5 text-[#f4aa78]" /></span>{item}</p>)}</div></div>
        <p className="text-xs text-[#819f92]">No pricing has been applied to this build.</p>
      </section>
      <section className="auth-form-wrap">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#607970]"><ArrowLeft className="size-4" />Back home</Link>
          <h2 className="font-display text-4xl font-bold tracking-[-.05em] text-[#173e33]">Create your workspace</h2>
          <p className="mt-2 text-sm text-[#71877f]">Start with the details we need to create your account.</p>
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="field-label">Your name<input className="field-input" name="name" autoComplete="name" required minLength={2} placeholder="Ada Okafor" /></label>
            <label className="field-label">Business name<input className="field-input" name="businessName" autoComplete="organization" required minLength={2} placeholder="The Garden House" /></label>
            <label className="field-label">Work email<input className="field-input" name="email" type="email" autoComplete="email" required placeholder="ada@business.com" /></label>
            <label className="field-label">Password<input className="field-input" name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={128} placeholder="At least 8 characters" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            {success && <p className="notice" role="status">{success}</p>}
            <button disabled={loading} className="primary-button w-full">{loading ? <LoaderCircle className="size-4 animate-spin" /> : <>Create account <ArrowRight className="size-4" /></>}</button>
          </form>
          <p className="mt-6 text-center text-sm text-[#71877f]">Already have an account? <Link className="font-bold text-[#d86647]" href="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
