"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle,
  Clock,
  Headphones,
  PhoneCall,
  PhoneForwarded,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";

type EscalationBoxProps = {
  transferPhone?: string | null;
  transferHoursSummary?: string;
  onUpdateTransferPhone?: (phone: string) => void;
};

export default function EscalationBox({
  transferPhone = "",
  transferHoursSummary = "Standard business hours",
}: EscalationBoxProps) {
  const [activeTab, setActiveTab] = useState<"rules" | "flow">("rules");

  const rules = [
    {
      id: "explicit_request",
      title: "Explicit Human Request",
      desc: "Caller explicitly asks to speak to staff, a manager, or a specific person.",
      icon: UserCheck,
      status: "Active",
      badge: "Default Rule",
    },
    {
      id: "urgent_safety",
      title: "Urgent Safety & Emergency",
      desc: "Keywords matching safety, medical, legal, or immediate danger triggers urgent transfer.",
      icon: AlertTriangle,
      status: "Active",
      badge: "High Priority",
    },
    {
      id: "unhandled_inquiry",
      title: "Unhandled Information Request",
      desc: "AI lacks verified business facts to fulfill the request accurately.",
      icon: ShieldAlert,
      status: "Active",
      badge: "Fallback Rule",
    },
    {
      id: "off_hours",
      title: "After-Hours Fallback",
      desc: "Transfers requested outside business hours trigger automatic message recording.",
      icon: Clock,
      status: "Active",
      badge: "Schedule Gated",
    },
  ];

  return (
    <div className="rounded-3xl border border-[#dedfe6] bg-white p-6 shadow-sm space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eeeef4] pb-5">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-amber-500/10 text-amber-600">
            <ShieldAlert className="size-6" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-[#1a1b24]">The Escalation Box</h3>
            <p className="text-xs text-[#73757f]">
              Autonomous transfer & human takeover safeguards.
            </p>
          </div>
        </div>

        <div className="flex rounded-xl bg-[#f0f1f6] p-1 text-xs font-semibold text-[#62646e]">
          <button
            onClick={() => setActiveTab("rules")}
            className={`rounded-lg px-3 py-1.5 transition-all ${
              activeTab === "rules"
                ? "bg-white text-[#1a1b24] shadow-sm font-bold"
                : "hover:text-[#1a1b24]"
            }`}
          >
            Escalation Rules
          </button>
          <button
            onClick={() => setActiveTab("flow")}
            className={`rounded-lg px-3 py-1.5 transition-all ${
              activeTab === "flow"
                ? "bg-white text-[#1a1b24] shadow-sm font-bold"
                : "hover:text-[#1a1b24]"
            }`}
          >
            Resolution Flow
          </button>
        </div>
      </div>

      {activeTab === "rules" ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {rules.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.id}
                  className="rounded-2xl border border-[#e5e6ee] bg-[#fcfcfe] p-4 space-y-2 hover:border-[#cbccdc] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-bold text-xs text-[#2b2c3b]">
                      <Icon className="size-4 text-[#66699f]" /> {rule.title}
                    </span>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      {rule.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#686a75] leading-relaxed">{rule.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#f4f4f9] p-4 text-xs leading-relaxed text-[#5e606c] space-y-2 border border-[#e1e2ec]">
            <div className="flex items-center justify-between font-bold text-[#1f2029]">
              <span className="flex items-center gap-2">
                <PhoneForwarded className="size-4 text-[#7073aa]" /> Current Escalation Target
              </span>
              <span className="text-emerald-600 flex items-center gap-1 font-semibold">
                <CheckCircle className="size-3.5" /> Ready
              </span>
            </div>
            <p>
              Primary Staff Phone:{" "}
              <span className="font-mono font-bold text-[#111218]">
                {transferPhone || "No transfer phone set"}
              </span>
            </p>
            <p className="text-[11px] text-[#787985]">
              Schedule: {transferHoursSummary}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <p className="text-[#656773] leading-relaxed">
            How Ringlya processes calls from initial answer to staff transfer:
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-[#e5e6ee] bg-[#fbfbfd] p-3.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-600 font-bold">
                1
              </span>
              <div>
                <p className="font-bold text-[#20212b]">1. AI Answers Call</p>
                <p className="text-[#6d6f7c] mt-0.5">
                  Vapi assistant greets caller using business details and grounded knowledge facts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#e5e6ee] bg-[#fbfbfd] p-3.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-xl bg-amber-500/10 text-amber-600 font-bold">
                2
              </span>
              <div>
                <p className="font-bold text-[#20212b]">2. Escalation Check</p>
                <p className="text-[#6d6f7c] mt-0.5">
                  If caller asks for staff or urgent safety keyword matches, tool triggers transfer.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#e5e6ee] bg-[#fbfbfd] p-3.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
                3
              </span>
              <div>
                <p className="font-bold text-[#20212b]">3. PSTN Transfer / Takeover</p>
                <p className="text-[#6d6f7c] mt-0.5">
                  Call bridges to staff phone. Staff can also click 1-click Takeover on Calls dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
