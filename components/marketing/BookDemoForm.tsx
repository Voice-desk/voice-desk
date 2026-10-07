"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type DemoForm = { name: string; email: string; message: string };
type DemoErrors = Partial<Record<keyof DemoForm, string>>;

const initialForm: DemoForm = { name: "", email: "", message: "" };

export default function BookDemoForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: DemoErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid work email.";
    if (form.message.trim().length < 12) nextErrors.message = "Tell us a little more about your call workflow.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
  };

  if (submitted) {
    return (
      <div className="demo-form-success" role="status">
        <CheckCircle2 aria-hidden="true" />
        <h3>Thanks — we’ll be in touch.</h3>
        <p>Your request has been captured. Connect this form to your CRM or email endpoint when you are ready to receive submissions.</p>
        <button type="button" onClick={() => setSubmitted(false)}>Send another request</button>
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
            placeholder="Jane Smith"
          />
          {errors.name && <small id="demo-name-error">{errors.name}</small>}
        </label>
        <label>
          <span>Work email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "demo-email-error" : undefined}
            placeholder="jane@company.com"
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
          placeholder="Tell us about your calls, hours, and the outcomes you want Sarah to complete."
        />
        {errors.message && <small id="demo-message-error">{errors.message}</small>}
      </label>
      <button type="submit">Request a demo <ArrowRight aria-hidden="true" /></button>
      <p>By submitting, you agree that our team may contact you about Ringlya.</p>
    </form>
  );
}
