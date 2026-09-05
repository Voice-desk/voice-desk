"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ThumbsUp,
  ThumbsDown,
  FileCheck
} from "lucide-react";

interface QACallRecord {
  id: string;
  code: string;
  callerName: string;
  intent: string;
  issueCategory: "Low Confidence" | "Flagged by Staff" | "Hallucination Suspect" | "Clean Pass";
  confidenceScore: number;
  qualityScore: number;
  reviewStatus: "Pending Review" | "Reviewed - Approved" | "Reviewed - Needs Fine-Tuning";
  date: string;
  transcriptSample: string;
  aiResponse: string;
  flagReason?: string;
}

const MOCK_QA_CALLS: QACallRecord[] = [
  {
    id: "qa-1",
    code: "CALL-8942-89",
    callerName: "Dr. Evelyn Vance",
    intent: "Spa Package & Dietary Restrictions",
    issueCategory: "Low Confidence",
    confidenceScore: 0.76,
    qualityScore: 82,
    reviewStatus: "Pending Review",
    date: "Today, 09:42 AM",
    transcriptSample: "Do your spa package lunches include gluten-free and keto options?",
    aiResponse: "Yes, our spa bistro offers customized gluten-free dining upon advance request.",
    flagReason: "AI confidence dropped to 76% when verifying keto menu options."
  },
  {
    id: "qa-2",
    code: "CALL-8942-92",
    callerName: "Gregory Hayes",
    intent: "Cancellation Policy Query",
    issueCategory: "Flagged by Staff",
    confidenceScore: 0.94,
    qualityScore: 95,
    reviewStatus: "Reviewed - Approved",
    date: "Yesterday, 04:15 PM",
    transcriptSample: "What is the fee if I cancel 48 hours prior to check-in?",
    aiResponse: "Cancellations made 48 hours before check-in incur no fee under our Flexible Booking policy.",
  },
  {
    id: "qa-3",
    code: "CALL-8942-94",
    callerName: "Samantha Miller",
    intent: "Yacht Rental Booking",
    issueCategory: "Hallucination Suspect",
    confidenceScore: 0.62,
    qualityScore: 68,
    reviewStatus: "Reviewed - Needs Fine-Tuning",
    date: "Sep 3, 2026",
    transcriptSample: "Can I charter the hotel yacht directly through phone right now?",
    aiResponse: "Yes, our 50ft luxury yacht is available for $1,200 per afternoon.",
    flagReason: "Hotel concierge yacht charter requires manual harbor master sign-off."
  }
];

export default function AIQualityCenterPage() {
  const [qaRecords, setQaRecords] = useState<QACallRecord[]>(MOCK_QA_CALLS);
  const [selectedRecord, setSelectedRecord] = useState<QACallRecord>(MOCK_QA_CALLS[0]);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const filteredRecords = qaRecords.filter((r) => {
    if (activeFilter === "Flagged") return r.issueCategory !== "Clean Pass";
    if (activeFilter === "Pending") return r.reviewStatus === "Pending Review";
    return true;
  });

  const handleUpdateReviewStatus = (status: QACallRecord["reviewStatus"]) => {
    setQaRecords((prev) =>
      prev.map((r) => (r.id === selectedRecord.id ? { ...r, reviewStatus: status } : r))
    );
    setSelectedRecord((prev) => ({ ...prev, reviewStatus: status }));
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
            <span>Autonomous Quality Assurance &amp; Governance Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            AI Quality &amp; Evaluation Workspace
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Review low-confidence voice interactions, audit policy compliance, label test cases, and fine-tune receptionist prompts.
          </p>
        </div>

        {/* QA KPI Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Avg Quality Score</span>
            <span className="text-xl font-extrabold text-emerald-600">96.2 / 100</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Hallucination Rate</span>
            <span className="text-xl font-extrabold text-[#a855f7]">0.02%</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Pending Audits</span>
            <span className="text-xl font-extrabold text-amber-600">1 Call</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Queue (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-2 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-between text-xs">
            {["All", "Flagged", "Pending"].map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`flex-1 py-2 rounded-xl font-bold transition-all ${
                  activeFilter === f
                    ? "bg-[#a855f7] text-white shadow-md shadow-purple-500/20"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {f} Calls
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredRecords.map((r) => {
              const isSelected = selectedRecord.id === r.id;
              return (
                <div
                  key={r.id}
                  onClick={() => setSelectedRecord(r)}
                  className={`p-5 rounded-3xl cursor-pointer border transition-all ${
                    isSelected
                      ? "bg-purple-50/80 border-purple-300 shadow-sm ring-1 ring-purple-300"
                      : "bg-white border-slate-200/90 hover:bg-slate-50/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-purple-700 px-2.5 py-0.5 rounded-md bg-purple-100/80 border border-purple-200">
                      {r.code}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                      r.reviewStatus === "Pending Review"
                        ? "bg-amber-50 border-amber-200 text-amber-800"
                        : "bg-emerald-50 border-emerald-200 text-emerald-800"
                    }`}>
                      {r.reviewStatus}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900">{r.callerName}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{r.intent}</p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium">
                    <span className="text-rose-600 font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {r.issueCategory}
                    </span>
                    <span className="text-slate-500 font-mono">
                      Quality: <strong className="text-slate-900">{r.qualityScore}/100</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Audit Inspector (7 cols) */}
        <div className="lg:col-span-7 flex flex-col bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm min-h-[600px]">
          
          <div className="p-6 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-purple-700 font-bold">{selectedRecord.code}</span>
              <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">{selectedRecord.callerName}</h2>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Quality Index:</span>
              <span className="px-3 py-1 rounded-xl bg-purple-100 border border-purple-200 text-purple-800 font-extrabold text-xs">
                {selectedRecord.qualityScore} / 100
              </span>
            </div>
          </div>

          <div className="p-4 bg-slate-50/60 border-b border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">Accuracy</span>
              <span className="font-bold text-emerald-700">100% Pass</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">Task Success</span>
              <span className="font-bold text-emerald-700">Complete</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">Policy Compliance</span>
              <span className="font-bold text-purple-700">95% Verified</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
              <span className="text-slate-400 text-[10px] block font-bold uppercase">AI Confidence</span>
              <span className="font-bold text-cyan-700">{(selectedRecord.confidenceScore * 100).toFixed(0)}%</span>
            </div>
          </div>

          <div className="flex-1 p-6 space-y-4 max-h-[360px] overflow-y-auto bg-slate-50/40">
            {selectedRecord.flagReason && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
                <span className="font-bold flex items-center gap-1.5 uppercase text-[10px] tracking-wider text-amber-700">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Audit Flag Notice
                </span>
                <p className="font-medium">{selectedRecord.flagReason}</p>
              </div>
            )}

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <span className="text-slate-500 font-bold text-[10px] uppercase">Guest Inquiry:</span>
                <p className="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 font-medium">
                  "{selectedRecord.transcriptSample}"
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-purple-700 font-bold text-[10px] uppercase">Victoria AI Response:</span>
                <p className="p-3.5 rounded-2xl bg-purple-50/80 border border-purple-200 text-purple-900 font-medium">
                  "{selectedRecord.aiResponse}"
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 border-t border-slate-100 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Submit QA Review Label:</span>
              {reviewSubmitted && <span className="text-xs text-emerald-700 font-bold">Review Saved Successfully!</span>}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleUpdateReviewStatus("Reviewed - Approved")}
                className="flex-1 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <ThumbsUp className="w-4 h-4 text-emerald-600" />
                <span>Approve (Good Pass)</span>
              </button>

              <button
                onClick={() => handleUpdateReviewStatus("Reviewed - Needs Fine-Tuning")}
                className="flex-1 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <ThumbsDown className="w-4 h-4 text-amber-600" />
                <span>Needs Fine-Tuning</span>
              </button>

              <button
                onClick={() => handleUpdateReviewStatus("Reviewed - Approved")}
                className="px-4 py-2.5 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center justify-center gap-1.5 transition-all"
              >
                <FileCheck className="w-4 h-4" />
                <span>Save Prompt Version</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
