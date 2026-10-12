"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type DemoForm = { name: string; email: string; message: string };
type DemoErrors = Partial<Record<keyof DemoForm, string>>;

const initialForm: DemoForm = { name: "", email: "", message: "" };

export default function BookDemoForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleFocusForm = () => {
      setSubmitted(false);
      setTimeout(() => {
        const input = document.querySelector<HTMLInputElement>("#book-demo input[name='name']");
        input?.focus({ preventScroll: true });
      }, 350);
    };

    window.addEventListener("focus-demo-form", handleFocusForm);
    return () => window.removeEventListener("focus-demo-form", handleFocusForm);
  }, []);

  const validate = () => {
    const nextErrors: DemoErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (form.message.trim().length < 5) nextErrors.message = "Tell us what you'd like Sarah to help with.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (err) {
      console.error("Demo submission network issue:", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  if (submitted) {
    return (
      <div className="demo-form-success" role="status">
        <CheckCircle2 aria-hidden="true" />
        <h3>Thanks — we’ll be in touch!</h3>
        <p>We’ve received your details. Our team will review your requirements and reach out within 24 hours to schedule your personalized walkthrough of Sarah.</p>
        <div className="demo-form-success-actions">
          <a href="#sarah-phone" className="demo-action-primary">Try talking to Sarah now &uarr;</a>
          <button type="button" className="demo-action-secondary" onClick={() => setSubmitted(false)}>Submit another request</button>
        </div>
      </div>
    );
  }

  return (
    <form className="demo-form" onSubmit={submit} noValidate>
      <div className="demo-form-row">
        <label>
          <span>Name</span>
          <input
            name="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "demo-name-error" : undefined}
            placeholder="Enter your full name"
          />
          {errors.name && <small id="demo-name-error">{errors.name}</small>}
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "demo-email-error" : undefined}
            placeholder="Enter your email address"
          />
          {errors.email && <small id="demo-email-error">{errors.email}</small>}
        </label>
      </div>
      <label>
        <span>What should Sarah handle?</span>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "demo-message-error" : undefined}
          placeholder="Tell us what you'd like Sarah to help with..."
        />
        {errors.message && <small id="demo-message-error">{errors.message}</small>}
      </label>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending request…" : <>Request a demo <ArrowRight aria-hidden="true" /></>}
      </button>
      <p>By submitting, you agree that our team may contact you about Ringlya.</p>
    </form>
  );
}
