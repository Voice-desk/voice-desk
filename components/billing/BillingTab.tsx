"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Crown,
  HelpCircle,
  LoaderCircle,
  MessageSquare,
  Mic,
  Phone,
  Radio,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import CurrencySelector from "./CurrencySelector";
import UsageMeterBar from "./UsageMeterBar";
import { formatCurrency, detectUserCurrency, CurrencyCode } from "@/lib/currency";

type BillingState = {
  plan_tier: "trial" | "starter" | "grow" | "scale" | "agency";
  plan_name: string;
  base_price_usd: number;
  included_minutes: number;
  overage_rate_usd: number;
  used_minutes: number;
  overage_minutes: number;
  estimated_overage_usd: number;
  trial_ends_at: string;
  extra_phone_numbers: number;
  extra_workspaces: number;
  active_addons: string[];
  currency_code: CurrencyCode;
};

const POWER_ADDONS = [
  {
    id: "whatsapp",
    title: "WhatsApp Integration",
    description: "Send instant WhatsApp summaries and booking confirmations directly to callers.",
    priceUSD: 25,
    type: "monthly" as const,
    icon: MessageSquare,
  },
  {
    id: "calendar",
    title: "Calendar Booking (Calendly / Google)",
    description: "Real-time calendar slot checking and automated booking confirmation.",
    priceUSD: 15,
    type: "monthly" as const,
    icon: Calendar,
  },
  {
    id: "human_transfer",
    title: "Call Transfer to Human + Whisper Summary",
    description: "Instant phone forwarding with AI whisper summary spoken to staff before connection.",
    priceUSD: 20,
    type: "monthly" as const,
    icon: Phone,
  },
  {
    id: "voice_clone",
    title: "Custom Voice Clone",
    description: "Clone your business owner or team member's exact voice ($49 one-time setup).",
    priceUSD: 19,
    setupFeeUSD: 49,
    type: "monthly" as const,
    icon: Mic,
  },
];

export default function BillingTab() {
  const [billing, setBilling] = useState<BillingState | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>("USD");
  const [message, setMessage] = useState("");

  const fetchBilling = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/billing");
      const data = await res.json();
      if (res.ok && data.billing) {
        setBilling(data.billing);
        setSelectedCurrency(data.billing.currency_code || detectUserCurrency());
      }
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchBilling();
  }, []);

  const updateField = <K extends keyof BillingState>(key: K, value: BillingState[K]) => {
    if (!billing) return;
    setBilling({ ...billing, [key]: value });
  };

  const handleCurrencyChange = (code: CurrencyCode) => {
    setSelectedCurrency(code);
    if (billing) {
      updateField("currency_code", code);
    }
  };

  const toggleAddon = (addonId: string) => {
    if (!billing) return;
    const current = new Set(billing.active_addons);
    if (current.has(addonId)) {
      current.delete(addonId);
    } else {
      current.add(addonId);
    }
    updateField("active_addons", Array.from(current));
  };

  const triggerCheckout = async (newTier: BillingState["plan_tier"]) => {
    if (!billing) return;
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_tier: newTier,
          currency_code: selectedCurrency,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        if (data.checkout_url) {
          window.location.href = data.checkout_url;
          return;
        }
        setMessage(`Successfully activated ${newTier.toUpperCase()} plan!`);
        void fetchBilling();
      } else {
        setMessage(data.error || "Failed to start payment checkout.");
      }
    } catch {
      setMessage("Could not connect to payment gateway. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const saveBilling = async (newTier?: BillingState["plan_tier"]) => {
    if (newTier) {
      return triggerCheckout(newTier);
    }
    if (!billing) return;
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/billing", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan_tier: billing.plan_tier,
          extra_phone_numbers: billing.extra_phone_numbers,
          extra_workspaces: billing.extra_workspaces,
          active_addons: billing.active_addons,
          currency_code: selectedCurrency,
        }),
      });

      if (res.ok) {
        setMessage("Saved billing and add-on configurations.");
        void fetchBilling();
      } else {
        const err = await res.json();
        setMessage(err.error || "Failed to update billing details.");
      }
    } catch {
      setMessage("Could not save billing changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !billing) {
    return (
      <div className="p-12 text-center text-sm text-[#73757f] flex items-center justify-center gap-2">
        <LoaderCircle className="size-5 animate-spin text-[#7073aa]" />
        <span>Loading workspace subscription &amp; billing metrics...</span>
      </div>
    );
  }

  // Monthly estimation math
  let monthlyTotalUSD = billing.base_price_usd;
  monthlyTotalUSD += billing.extra_phone_numbers * 15;
  monthlyTotalUSD += billing.extra_workspaces * 35;

  billing.active_addons.forEach((id) => {
    const item = POWER_ADDONS.find((a) => a.id === id);
    if (item) monthlyTotalUSD += item.priceUSD;
  });

  return (
    <div className="space-y-8">
      {/* Top Banner & Currency Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Billing &amp; Add-ons</p>
          <h2 className="font-display text-2xl font-bold text-[#202024]">Subscription &amp; Monetization</h2>
          <p className="text-sm text-[#62646e]">Manage plan tiers, call usage allowances, extra phone lines, and power add-ons.</p>
        </div>

        <CurrencySelector value={selectedCurrency} onChange={handleCurrencyChange} />
      </div>

      {message && <div className="notice">{message}</div>}

      {/* Trial Countdown Banner */}
      {billing.plan_tier === "trial" && (
        <div className="rounded-3xl border border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-amber-500 text-white shadow-md">
              <Clock className="size-5" />
            </span>
            <div>
              <p className="font-bold text-sm text-amber-950">30-Day Free Trial Active</p>
              <p className="text-xs text-amber-900/80">
                100 call minutes included. Upgrade to <strong>Grow ($349/mo)</strong> to unlock 1,000 minutes and lower overage rates.
              </p>
            </div>
          </div>

          <button
            onClick={() => saveBilling("grow")}
            disabled={saving}
            className="primary-button text-xs py-2 px-4 gap-1.5 bg-amber-950 hover:bg-black"
          >
            Upgrade to Grow Plan <ArrowRight className="size-3.5" />
          </button>
        </div>
      )}

      {/* Real-time Usage Meter Bar */}
      <UsageMeterBar
        usedMinutes={billing.used_minutes}
        includedMinutes={billing.included_minutes}
        overageRateUSD={billing.overage_rate_usd}
        currency={selectedCurrency}
        planName={billing.plan_name}
      />

      {/* Plans Selection Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-[#202024]">Select Workspace Plan</h3>
          <span className="text-xs text-[#73757f]">Twilio PSTN + AI Voice Included</span>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {/* Starter Plan */}
          <div
            className={`relative rounded-3xl border p-5 space-y-4 transition-all ${
              billing.plan_tier === "starter"
                ? "border-[#7073aa] bg-white shadow-md ring-2 ring-[#7073aa]/20"
                : "border-[#dedfe6] bg-white/70 hover:bg-white"
            }`}
          >
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#73757f]">Starter Plan</span>
              <h4 className="font-display text-2xl font-bold text-[#202024]">
                {formatCurrency(99, selectedCurrency)} <span className="text-xs font-normal text-[#73757f]">/mo</span>
              </h4>
              <p className="text-xs text-[#62646e]">For small service businesses needing essential call handling.</p>
            </div>

            <div className="rounded-2xl bg-[#f7f7fa] p-3 text-xs space-y-1">
              <p className="font-bold text-[#202024]">250 Mins Included</p>
              <p className="text-[#73757f]">Overage: {formatCurrency(0.36, selectedCurrency)} / min</p>
            </div>

            <ul className="space-y-2 text-xs text-[#555760]">
              <li className="flex items-center gap-2"><Check className="size-3.5 text-[#7073aa]" /> 1 Connected Phone Line</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-[#7073aa]" /> 1 Workspace Location</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-[#7073aa]" /> Daytime Receptionist</li>
            </ul>

            <button
              onClick={() => saveBilling("starter")}
              disabled={saving || billing.plan_tier === "starter"}
              className={`w-full ${
                billing.plan_tier === "starter" ? "secondary-button text-xs opacity-60" : "primary-button text-xs"
              }`}
            >
              {billing.plan_tier === "starter" ? "Current Plan" : "Choose Starter"}
            </button>
          </div>

          {/* Grow Plan - YOUR MONEY MAKER */}
          <div
            className={`relative rounded-3xl border p-5 space-y-4 transition-all ${
              billing.plan_tier === "grow"
                ? "border-amber-500 bg-white shadow-xl ring-2 ring-amber-500/30"
                : "border-amber-400/80 bg-gradient-to-b from-amber-50/50 to-white hover:bg-white"
            }`}
          >
            <span className="absolute -top-3 right-4 rounded-full bg-amber-500 text-white px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Crown className="size-3" /> Most Popular
            </span>

            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Grow Plan</span>
              <h4 className="font-display text-2xl font-bold text-[#202024]">
                {formatCurrency(349, selectedCurrency)} <span className="text-xs font-normal text-[#73757f]">/mo</span>
              </h4>
              <p className="text-xs text-[#62646e]">Maximum ROI. Designed for busy multi-call service teams.</p>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-xs space-y-1">
              <p className="font-bold text-amber-950">1,000 Mins Included</p>
              <p className="text-amber-900/80">Overage: {formatCurrency(0.19, selectedCurrency)} / min (80% Savings)</p>
            </div>

            <ul className="space-y-2 text-xs text-[#333]">
              <li className="flex items-center gap-2"><Check className="size-3.5 text-amber-600 font-bold" /> 1,000 Call Minutes</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-amber-600 font-bold" /> After-Hours Mode</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-amber-600 font-bold" /> Self-Learning KB Inbox</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-amber-600 font-bold" /> Priority Setup ($199 waived)</li>
            </ul>

            <button
              onClick={() => saveBilling("grow")}
              disabled={saving || billing.plan_tier === "grow"}
              className={`w-full ${
                billing.plan_tier === "grow"
                  ? "secondary-button text-xs opacity-60"
                  : "primary-button text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold"
              }`}
            >
              {billing.plan_tier === "grow" ? "Current Plan" : "Upgrade to Grow"}
            </button>
          </div>

          {/* Scale Plan */}
          <div
            className={`relative rounded-3xl border p-5 space-y-4 transition-all ${
              billing.plan_tier === "scale"
                ? "border-[#7073aa] bg-white shadow-md ring-2 ring-[#7073aa]/20"
                : "border-[#dedfe6] bg-white/70 hover:bg-white"
            }`}
          >
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#73757f]">Scale Plan</span>
              <h4 className="font-display text-2xl font-bold text-[#202024]">
                {formatCurrency(799, selectedCurrency)} <span className="text-xs font-normal text-[#73757f]">/mo</span>
              </h4>
              <p className="text-xs text-[#62646e]">Dedicated prompt tuning, custom onboarding &amp; SLA.</p>
            </div>

            <div className="rounded-2xl bg-[#f7f7fa] p-3 text-xs space-y-1">
              <p className="font-bold text-[#202024]">2,500 Mins Included</p>
              <p className="text-[#73757f]">Overage: {formatCurrency(0.12, selectedCurrency)} / min + $199 Setup Fee</p>
            </div>

            <ul className="space-y-2 text-xs text-[#555760]">
              <li className="flex items-center gap-2"><Check className="size-3.5 text-[#7073aa]" /> Dedicated Prompt Engineer</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-[#7073aa]" /> Custom KB Auto-Import</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-[#7073aa]" /> Custom SLA Guarantee</li>
            </ul>

            <button
              onClick={() => saveBilling("scale")}
              disabled={saving || billing.plan_tier === "scale"}
              className={`w-full ${
                billing.plan_tier === "scale" ? "secondary-button text-xs opacity-60" : "primary-button text-xs"
              }`}
            >
              {billing.plan_tier === "scale" ? "Current Plan" : "Choose Scale"}
            </button>
          </div>

          {/* Agency Reseller Plan */}
          <div
            className={`relative rounded-3xl border p-5 space-y-4 transition-all ${
              billing.plan_tier === "agency"
                ? "border-purple-500 bg-white shadow-md ring-2 ring-purple-500/20"
                : "border-purple-200 bg-gradient-to-b from-purple-50/50 to-white hover:bg-white"
            }`}
          >
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Agency / Reseller</span>
              <h4 className="font-display text-2xl font-bold text-[#202024]">
                {formatCurrency(349, selectedCurrency)} <span className="text-xs font-normal text-[#73757f]">/mo base</span>
              </h4>
              <p className="text-xs text-[#62646e]">Resell to clients at $149/mo each. Pay $49 per client workspace.</p>
            </div>

            <div className="rounded-2xl bg-purple-50 border border-purple-200 p-3 text-xs space-y-1">
              <p className="font-bold text-purple-950">5,000 Volume Mins</p>
              <p className="text-purple-900/80">+$49/mo per client location</p>
            </div>

            <ul className="space-y-2 text-xs text-[#555760]">
              <li className="flex items-center gap-2"><Check className="size-3.5 text-purple-600" /> Multi-Tenant Agency Dashboard</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-purple-600" /> Client Workspace Reselling</li>
              <li className="flex items-center gap-2"><Check className="size-3.5 text-purple-600" /> High Volume Minutes</li>
            </ul>

            <button
              onClick={() => saveBilling("agency")}
              disabled={saving || billing.plan_tier === "agency"}
              className={`w-full ${
                billing.plan_tier === "agency" ? "secondary-button text-xs opacity-60" : "primary-button text-xs"
              }`}
            >
              {billing.plan_tier === "agency" ? "Current Plan" : "Enable Agency Plan"}
            </button>
          </div>
        </div>
      </section>

      {/* Multi-Location & Power Add-ons Store */}
      <section className="panel space-y-6">
        <div className="section-title">
          <span>
            <Zap className="size-5" />
          </span>
          <div>
            <h2>Multi-Location &amp; Power Add-ons Store</h2>
            <p>Customize your AI receptionist with high-converting power add-ons.</p>
          </div>
        </div>

        {/* Location & Extra Phone Number Steppers */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#dedfe6] bg-[#fcfcfe] p-4 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-[#202024] flex items-center gap-2">
                <Phone className="size-4 text-[#7073aa]" /> Extra Phone Numbers
              </p>
              <p className="text-xs text-[#73757f]">
                {formatCurrency(15, selectedCurrency)} / mo per additional line
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateField("extra_phone_numbers", Math.max(0, billing.extra_phone_numbers - 1))}
                className="grid size-8 place-items-center rounded-xl bg-[#f0f1f6] font-bold text-sm"
              >
                -
              </button>
              <span className="font-bold text-sm w-6 text-center">{billing.extra_phone_numbers}</span>
              <button
                type="button"
                onClick={() => updateField("extra_phone_numbers", billing.extra_phone_numbers + 1)}
                className="grid size-8 place-items-center rounded-xl bg-[#202024] text-white font-bold text-sm"
              >
                +
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#dedfe6] bg-[#fcfcfe] p-4 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm text-[#202024] flex items-center gap-2">
                <Building2 className="size-4 text-[#7073aa]" /> Extra Workspace / Locations
              </p>
              <p className="text-xs text-[#73757f]">
                {formatCurrency(35, selectedCurrency)} / mo per additional location
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateField("extra_workspaces", Math.max(0, billing.extra_workspaces - 1))}
                className="grid size-8 place-items-center rounded-xl bg-[#f0f1f6] font-bold text-sm"
              >
                -
              </button>
              <span className="font-bold text-sm w-6 text-center">{billing.extra_workspaces}</span>
              <button
                type="button"
                onClick={() => updateField("extra_workspaces", billing.extra_workspaces + 1)}
                className="grid size-8 place-items-center rounded-xl bg-[#202024] text-white font-bold text-sm"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Power Add-ons Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {POWER_ADDONS.map((addon) => {
            const Icon = addon.icon;
            const isActive = billing.active_addons.includes(addon.id);

            return (
              <div
                key={addon.id}
                onClick={() => toggleAddon(addon.id)}
                className={`cursor-pointer rounded-2xl border p-4 space-y-2 transition-all ${
                  isActive
                    ? "border-[#7073aa] bg-[#f4f4fb] shadow-sm"
                    : "border-[#dedfe6] bg-white hover:border-[#7073aa]/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-bold text-sm text-[#202024]">
                    <Icon className="size-4 text-[#7073aa]" /> {addon.title}
                  </span>
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={() => {}}
                    className="size-5 accent-[#7073aa]"
                  />
                </div>
                <p className="text-xs text-[#62646e] leading-relaxed">{addon.description}</p>
                <p className="text-xs font-bold text-[#7073aa]">
                  +{formatCurrency(addon.priceUSD, selectedCurrency)}/mo
                  {addon.setupFeeUSD ? ` (${formatCurrency(addon.setupFeeUSD, selectedCurrency)} setup)` : ""}
                </p>
              </div>
            );
          })}
        </div>

        {/* Summary Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eeeef4] pt-5">
          <div>
            <p className="text-xs text-[#73757f] uppercase font-bold">Estimated Monthly Total</p>
            <p className="font-display text-2xl font-bold text-[#202024]">
              {formatCurrency(monthlyTotalUSD, selectedCurrency)} <span className="text-xs font-normal text-[#73757f]">/mo</span>
            </p>
          </div>

          <button onClick={() => saveBilling()} disabled={saving} className="primary-button">
            {saving ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save &amp; Update Billing
          </button>
        </div>
      </section>
    </div>
  );
}
