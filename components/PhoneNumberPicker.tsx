"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, LoaderCircle, Phone, RefreshCw } from "lucide-react";

type AvailablePhoneNumber = {
  twilio_phone_number_sid: string;
  number: string;
  label: string;
  capabilities: { voice: boolean; sms: boolean };
  selected: boolean;
  status: string;
};

export default function PhoneNumberPicker({
  value,
  onChange,
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const [numbers, setNumbers] = useState<AvailablePhoneNumber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/phone-numbers/available", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load phone numbers.");
      const available = (result.phone_numbers ?? []) as AvailablePhoneNumber[];
      setNumbers(available);
      const selected = available.find(item => item.selected);
      if (selected) onChange(selected.twilio_phone_number_sid);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load phone numbers.");
    } finally {
      setLoading(false);
    }
  }, [onChange]);

  useEffect(() => { void load(); }, [load]);

  if (loading) return <div className="flex min-h-36 items-center justify-center rounded-3xl border border-[#d8dfd8] bg-white/60 text-sm text-[#647d74]"><LoaderCircle className="mr-2 size-4 animate-spin" />Loading your Twilio numbers…</div>;
  if (error) return <div className="rounded-3xl border border-[#e6b9ad] bg-[#fff4ef] p-5"><p className="text-sm text-[#8a4635]">{error}</p><button type="button" onClick={load} className="secondary-button mt-4"><RefreshCw className="size-4" />Try again</button></div>;
  if (!numbers.length) return <div className="rounded-3xl border border-[#d8dfd8] bg-white/60 p-6 text-sm leading-6 text-[#647d74]">No unassigned voice numbers are available in the connected Twilio account. Add a number to the master Twilio account, then refresh this page.</div>;

  return <div className="grid gap-3 sm:grid-cols-2">
    {numbers.map(item => {
      const active = value === item.twilio_phone_number_sid;
      return <button
        type="button"
        key={item.twilio_phone_number_sid}
        disabled={disabled || (item.selected && item.status === "active")}
        onClick={() => onChange(item.twilio_phone_number_sid)}
        className={`flex items-center gap-4 rounded-3xl border p-4 text-left transition ${active ? "border-[#4f846b] bg-[#eaf2ec] shadow-[0_8px_24px_rgba(45,116,88,.08)]" : "border-[#d8dfd8] bg-white/70 hover:border-[#91ad9f]"}`}
      >
        <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${active ? "bg-[#d7e8dc] text-[#2d7458]" : "bg-[#f2f3ee] text-[#71877f]"}`}><Phone className="size-5" /></span>
        <span className="min-w-0 flex-1"><strong className="block truncate text-sm text-[#173e33]">{item.label}</strong><span className="mt-1 block font-mono text-sm text-[#58736b]">{item.number}</span><small className="mt-1 block text-[#7a8d85]">{item.selected ? item.status : item.capabilities.sms ? "Voice & SMS" : "Voice"}</small></span>
        <span className={`grid size-6 shrink-0 place-items-center rounded-full border ${active ? "border-[#4f846b] bg-[#4f846b] text-white" : "border-[#b9c8c0]"}`}>{active && <Check className="size-3.5" />}</span>
      </button>;
    })}
  </div>;
}
