"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Bell,
  CheckCircle2,
  CircleUserRound,
  CreditCard,
  Database,
  Globe,
  LoaderCircle,
  Mail,
  Phone,
  RefreshCw,
  Save,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import PhoneNumberPicker from "@/components/PhoneNumberPicker";
import BillingTab from "@/components/billing/BillingTab";

type Settings = { full_name: string; notification_email: string; email_notifications: boolean };
type PhoneNumber = {
  id: string;
  twilio_phone_number_sid: string | null;
  vapi_phone_number_id: string | null;
  number: string;
  label: string;
  status: string;
};

type IntegrationService = {
  name: string;
  status: "connected" | "configured" | "needs_config" | "error";
  details: string;
};

type HealthCheckResponse = {
  timestamp: string;
  services: {
    database: IntegrationService;
    vapi: IntegrationService;
    twilio: IntegrationService;
    resend: IntegrationService;
  };
};

export default function SettingsClient({
  initial,
  initialNumbers,
}: {
  initial: Settings;
  initialNumbers: PhoneNumber[];
}) {
  const [activeTab, setActiveTab] = useState<"general" | "billing">("general");
  const [form, setForm] = useState(initial);
  const [numbers, setNumbers] = useState(initialNumbers);
  const [twilioSid, setTwilioSid] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  // Health check state
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthData, setHealthData] = useState<HealthCheckResponse | null>(null);

  const chooseNumber = useCallback((value: string) => setTwilioSid(value), []);
  const activeLine = numbers.find((number) => number.status === "active");

  const runHealthCheck = useCallback(async () => {
    setHealthLoading(true);
    try {
      const res = await fetch("/api/settings/health");
      if (res.ok) {
        const data = await res.json();
        setHealthData(data);
      }
    } catch {
      // Ignore health fetch error silently
    } finally {
      setHealthLoading(false);
    }
  }, []);

  useEffect(() => {
    void runHealthCheck();
  }, [runHealthCheck]);

  async function save() {
    setBusy(true);
    const response = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setMessage(response.ok ? "Settings saved." : result.error);
    setBusy(false);
  }

  async function connect(event: React.FormEvent) {
    event.preventDefault();
    if (!twilioSid) return setMessage("Choose a phone number first.");
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/phone-numbers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ twilio_phone_number_sid: twilioSid, label: "Main line" }),
      });
      const result = await response.json();
      if (response.ok) {
        setNumbers((current) => [
          result.phone_number,
          ...current.filter((item) => item.id !== result.phone_number.id),
        ]);
        setMessage("Your number is active and connected to the receptionist.");
        void runHealthCheck();
      } else setMessage(result.error);
    } catch {
      setMessage("Could not connect the number. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Top Header & Tab Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dedfe6] pb-4">
        <div>
          <p className="eyebrow">Settings</p>
          <h1 className="font-display text-3xl font-bold text-[#202024]">Account &amp; Workspace Settings</h1>
          <p className="text-sm text-[#62646e]">Notifications, phone lines, integrations, and workspace subscription billing.</p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-white p-1.5 border border-[#dedfe6] shadow-sm">
          <button
            type="button"
            onClick={() => setActiveTab("general")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTab === "general"
                ? "bg-[#202024] text-white shadow-sm"
                : "text-[#62646e] hover:bg-[#f0f1f6]"
            }`}
          >
            <CircleUserRound className="size-4" /> Account &amp; Lines
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("billing")}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTab === "billing"
                ? "bg-[#7073aa] text-white shadow-sm"
                : "text-[#62646e] hover:bg-[#f0f1f6]"
            }`}
          >
            <CreditCard className="size-4" /> Billing &amp; Add-ons
          </button>
        </div>
      </div>

      {message && <div className="notice">{message}</div>}

      {/* Render Billing Tab or General Tab */}
      {activeTab === "billing" ? (
        <BillingTab />
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-2">
            {/* Account Settings Panel */}
            <section className="panel space-y-6">
              <div className="section-title">
                <span>
                  <CircleUserRound className="size-5" />
                </span>
                <div>
                  <h2>Your account</h2>
                  <p>How Ringlya addresses and contacts you.</p>
                </div>
              </div>
              <label className="field-label">
                Full name
                <input
                  className="field-input"
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                />
              </label>
              <label className="field-label">
                Call summary email
                <input
                  className="field-input"
                  type="email"
                  value={form.notification_email}
                  onChange={(e) => setForm({ ...form, notification_email: e.target.value })}
                />
              </label>
              <label className="flex items-center justify-between rounded-2xl border border-[#dedfe6] p-4">
                <span className="flex items-center gap-3">
                  <Bell className="size-5 text-[#66699f]" />
                  <span>
                    <strong className="block text-sm">Email call summaries</strong>
                    <small className="text-[#73757f]">Sent after a call ends.</small>
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={form.email_notifications}
                  onChange={(e) => setForm({ ...form, email_notifications: e.target.checked })}
                  className="size-5 accent-[#7073aa]"
                />
              </label>
              <button disabled={busy} onClick={save} className="primary-button">
                {busy ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
                Save settings
              </button>
            </section>

            {/* Ringlya Phone Line Panel */}
            <section className="panel space-y-6">
              <div className="section-title">
                <span>
                  <Phone className="size-5" />
                </span>
                <div>
                  <h2>Ringlya phone line</h2>
                  <p>Selected and managed securely inside your workspace.</p>
                </div>
              </div>
              {activeLine ? (
                <div className="rounded-3xl bg-[#f0f1f6] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold">{activeLine.label}</p>
                      <p className="mt-1 font-mono text-sm text-[#62646e]">{activeLine.number}</p>
                    </div>
                    <span className="status-pill">
                      <span className="live-dot" />
                      active
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#686a75]">
                    This number is connected to your current receptionist and ready for calls.
                  </p>
                </div>
              ) : (
                <form onSubmit={connect} className="space-y-4">
                  <PhoneNumberPicker value={twilioSid} onChange={chooseNumber} disabled={busy} />
                  <button disabled={busy || !twilioSid} className="secondary-button">
                    {busy ? <LoaderCircle className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                    Set up selected number
                  </button>
                </form>
              )}
            </section>
          </div>

          {/* Integrations & System Connection Health Panel */}
          <section className="panel space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eeeef4] pb-4">
              <div className="section-title">
                <span>
                  <Zap className="size-5" />
                </span>
                <div>
                  <h2>System Integrations &amp; Connections</h2>
                  <p>Live health monitoring for connected platforms and underlying services.</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void runHealthCheck()}
                disabled={healthLoading}
                className="secondary-button text-xs py-1.5 px-3 min-h-0"
              >
                {healthLoading ? (
                  <RefreshCw className="size-3.5 animate-spin" />
                ) : (
                  <Activity className="size-3.5" />
                )}
                {healthLoading ? "Testing..." : "Test Connections"}
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <IntegrationCard
                icon={Server}
                title="Vapi Voice AI"
                service={healthData?.services.vapi}
                fallbackText="Vapi Assistant & Engine"
              />

              <IntegrationCard
                icon={Phone}
                title="Twilio PSTN"
                service={healthData?.services.twilio}
                fallbackText="Carrier & Numbers"
              />

              <IntegrationCard
                icon={Mail}
                title="Resend Email"
                service={healthData?.services.resend}
                fallbackText="Call Summaries Delivery"
              />

              <IntegrationCard
                icon={Database}
                title="PostgreSQL DB"
                service={healthData?.services.database}
                fallbackText="Session & History Data"
              />
            </div>

            {healthData?.timestamp && (
              <p className="text-right text-[11px] text-[#8e8ea2]">
                Last verified: {new Date(healthData.timestamp).toLocaleTimeString()}
              </p>
            )}
          </section>

          {/* Security Assurance Panel */}
          <section className="panel">
            <div className="flex items-start gap-4">
              <span className="grid size-11 place-items-center rounded-2xl bg-[#e9e9f4]">
                <ShieldCheck className="size-5 text-[#62659a]" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold">Securely managed by Ringlya</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-[#73757f]">
                  Your phone connection and receptionist configuration are handled securely in the background. Everything you need stays inside your workspace.
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function IntegrationCard({
  icon: Icon,
  title,
  service,
  fallbackText,
}: {
  icon: typeof Server;
  title: string;
  service?: IntegrationService;
  fallbackText: string;
}) {
  const status = service?.status || "configured";
  const isConnected = status === "connected";
  const isNeedsConfig = status === "needs_config";

  return (
    <div className="rounded-2xl border border-[#e1e2ec] bg-[#fcfcfe] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-bold text-sm text-[#1f2029]">
          <Icon className="size-4 text-[#7073aa]" /> {title}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold capitalize ${
            isConnected
              ? "bg-emerald-500/10 text-emerald-700"
              : isNeedsConfig
              ? "bg-amber-500/10 text-amber-700"
              : "bg-blue-500/10 text-blue-700"
          }`}
        >
          {status.replaceAll("_", " ")}
        </span>
      </div>

      <p className="text-xs text-[#686a75] leading-relaxed">
        {service?.details || fallbackText}
      </p>

      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8a8b98]">
        <CheckCircle2 className="size-3.5 text-emerald-600" />
        <span>System ready</span>
      </div>
    </div>
  );
}
