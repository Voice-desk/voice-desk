"use client";

import { useState } from "react";
import { Check, LoaderCircle, Mic2, PhoneForwarded, Radio, Save, Sparkles } from "lucide-react";
import EscalationBox from "./EscalationBox";

type Hours = Array<{ day: number; open: boolean; from: string; to: string }>;
type Receptionist = {
  name: string;
  greeting_message: string;
  language: string;
  voice_id: string;
  transfer_phone: string | null;
  transfer_hours: Hours;
  recording_enabled: boolean;
  status: string;
  last_sync_error: string | null;
};
const voices = ["Elliot", "Savannah", "Rohan", "Emma", "Clara", "Nico", "Sid", "Naina"];

export default function ReceptionistClient({ initial }: { initial: Receptionist }) {
  const [form, setForm] = useState({ ...initial, voice_id: initial.voice_id || "Elliot" });
  const [busy, setBusy] = useState<"save" | "publish" | null>(null);
  const [message, setMessage] = useState("");
  const update = <K extends keyof Receptionist>(key: K, value: Receptionist[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function persistDraft(showSuccessMessage: boolean) {
    const response = await fetch("/api/receptionist", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        greeting_message: form.greeting_message,
        language: form.language,
        voice_id: form.voice_id,
        transfer_phone: form.transfer_phone || "",
        transfer_hours: form.transfer_hours,
        recording_enabled: form.recording_enabled,
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || "Could not save the receptionist.");
      return false;
    }
    setForm((current) => ({
      ...current,
      status: result.receptionist.status,
      last_sync_error: result.receptionist.last_sync_error,
    }));
    if (showSuccessMessage) setMessage("Saved. Publish when you want these changes to answer calls.");
    return true;
  }

  async function save() {
    setBusy("save");
    setMessage("");
    try {
      await persistDraft(true);
    } catch {
      setMessage("Could not save the receptionist. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  async function publish() {
    setBusy("publish");
    setMessage("");
    try {
      if (!(await persistDraft(false))) return;
      const response = await fetch("/api/receptionist/publish", { method: "POST" });
      const result = await response.json();
      if (response.ok) {
        setForm((current) => ({ ...current, status: "active", last_sync_error: null }));
        setMessage("Your receptionist is live. New calls will use these settings.");
      } else {
        setMessage(result.error || "Could not publish your receptionist.");
      }
    } catch {
      setMessage("Could not publish your receptionist. Please try again.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-8">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Receptionist</p>
          <h1>Shape how Ringlya speaks.</h1>
          <p>One voice, one greeting, and clear rules for the rare human transfer.</p>
        </div>
        <span className={`status-pill ${form.status === "active" ? "" : "draft"}`}>
          <span className="live-dot" />
          {form.status}
        </span>
      </div>

      {message && <div className="notice">{message}</div>}
      {form.last_sync_error && (
        <div className="form-error">Last publish error: {form.last_sync_error}</div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
        <fieldset disabled={busy !== null} className="contents">
          {/* Voice & Welcome Panel */}
          <section className="panel space-y-6">
            <div className="section-title">
              <span>
                <Sparkles className="size-5" />
              </span>
              <div>
                <h2>Voice and welcome</h2>
                <p>What callers hear first.</p>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field-label">
                Receptionist name
                <input
                  className="field-input"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                />
              </label>
              <label className="field-label">
                Language or locale
                <input
                  className="field-input"
                  value={form.language}
                  onChange={(event) => update("language", event.target.value)}
                  placeholder="en"
                />
              </label>
            </div>
            <label className="field-label">
              Voice
              <div className="relative">
                <Mic2 className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#81838d]" />
                <select
                  className="field-input pl-11"
                  required
                  value={form.voice_id || "Elliot"}
                  onChange={(event) => update("voice_id", event.target.value)}
                >
                  {voices.map((voice) => (
                    <option value={voice} key={voice}>
                      {voice}
                    </option>
                  ))}
                </select>
              </div>
              <small>Choose a built-in voice directly in Ringlya.</small>
            </label>
            <label className="field-label">
              Greeting
              <textarea
                className="field-input min-h-28 resize-y"
                value={form.greeting_message}
                onChange={(event) => update("greeting_message", event.target.value)}
              />
            </label>
          </section>

          {/* Human Handoff & Transfer Number Settings */}
          <div className="space-y-6">
            <section className="panel space-y-6">
              <div className="section-title">
                <span>
                  <PhoneForwarded className="size-5" />
                </span>
                <div>
                  <h2>Human handoff</h2>
                  <p>AI keeps working unless these rules apply.</p>
                </div>
              </div>
              <div className="rounded-3xl bg-[#f0f1f6] p-4 text-sm leading-6 text-[#5f616c]">
                <strong className="text-[#202024]">Ringlya stays on every call.</strong> It transfers
                when the caller asks, safety is urgent, or human authorization is required. Staff can
                also take over from Calls.
              </div>
              <label className="field-label">
                Staff phone for transfers
                <input
                  className="field-input"
                  value={form.transfer_phone || ""}
                  onChange={(event) => update("transfer_phone", event.target.value)}
                  placeholder="+2348012345678"
                />
                <small>Transfers use the opening hours saved under Business details.</small>
              </label>
              <label className="flex items-center justify-between rounded-2xl border border-[#dedfe6] p-4">
                <span>
                  <strong className="block text-sm">Record call audio</strong>
                  <small className="text-[#73757f]">
                    Enable only after setting the consent flow required in your region.
                  </small>
                </span>
                <input
                  type="checkbox"
                  checked={form.recording_enabled}
                  onChange={(event) => update("recording_enabled", event.target.checked)}
                  className="size-5 accent-[#7073aa]"
                />
              </label>
            </section>

            {/* Integrated Escalation Box */}
            <EscalationBox
              transferPhone={form.transfer_phone}
              onUpdateTransferPhone={(phone) => update("transfer_phone", phone)}
            />
          </div>
        </fieldset>
      </div>

      <div className="flex flex-wrap justify-end gap-3">
        <button onClick={save} disabled={busy !== null} className="secondary-button">
          {busy === "save" ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          Save draft
        </button>
        <button onClick={publish} disabled={busy !== null} className="primary-button">
          {busy === "publish" ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Radio className="size-4" />
          )}
          Save &amp; go live
        </button>
      </div>
    </div>
  );
}
