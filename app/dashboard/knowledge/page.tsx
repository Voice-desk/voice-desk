"use client";

import React, { useState } from "react";
import { Sparkles, Plus, FileText, CheckCircle2, Save, Trash2, RefreshCw } from "lucide-react";

export default function EnhancedKnowledgeBasePage() {
  const [qaEntries, setQaEntries] = useState([
    { question: "What is your check-in and check-out policy?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in or late check-out can be requested via front desk." },
    { question: "Do you offer parking or valet services?", answer: "Yes, secure underground valet parking is available for $15 per night with 24/7 in/out access." },
    { question: "Are pets allowed in hotel rooms?", answer: "Small pets under 25 lbs are welcome in designated pet-friendly ocean suites with a $50 deposit." }
  ]);

  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");
  const [reindexing, setReindexing] = useState(false);
  const [reindexSuccess, setReindexSuccess] = useState(false);

  const handleAddQA = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;
    setQaEntries([...qaEntries, { question: newQ.trim(), answer: newA.trim() }]);
    setNewQ("");
    setNewA("");
  };

  const handleRemoveQA = (idx: number) => {
    setQaEntries(qaEntries.filter((_, i) => i !== idx));
  };

  const handleReindexAI = () => {
    setReindexing(true);
    setTimeout(() => {
      setReindexing(false);
      setReindexSuccess(true);
      setTimeout(() => setReindexSuccess(false), 4000);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Structured Knowledge Base &amp; Policy Editor</h1>
          <p className="text-xs text-slate-500 mt-1">Configure custom Q&amp;A rules, hotel policies, room amenity details, and dining menus for the AI receptionist.</p>
        </div>

        <button
          onClick={handleReindexAI}
          disabled={reindexing}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${reindexing ? "animate-spin" : ""}`} />
          <span>{reindexing ? "Re-indexing AI Prompts..." : "Re-index AI Prompts"}</span>
        </button>
      </div>

      {reindexSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Knowledge base re-indexed! Neural speech model updated in real-time across active lines.</span>
        </div>
      )}

      {/* Q&A List */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Custom Q&amp;A Rules ({qaEntries.length} Entries)</h2>

        <div className="space-y-3">
          {qaEntries.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 space-y-2 relative">
              <div className="flex items-center justify-between pr-8">
                <span className="font-bold text-slate-900 text-xs">Q: {item.question}</span>
                <button
                  onClick={() => handleRemoveQA(idx)}
                  className="text-slate-400 hover:text-rose-600 p-1 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
                A: {item.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Add New Entry Form */}
        <form onSubmit={handleAddQA} className="pt-4 border-t border-slate-100 space-y-3">
          <h3 className="text-xs font-bold text-slate-800">Add New Knowledge Base Entry</h3>
          <div className="space-y-3 text-xs">
            <input
              type="text"
              placeholder="Question caller might ask (e.g. Do you have late checkout?)"
              value={newQ}
              onChange={(e) => setNewQ(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-slate-50"
              required
            />
            <textarea
              rows={2}
              placeholder="Factual answer AI should speak..."
              value={newA}
              onChange={(e) => setNewA(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-slate-900 bg-slate-50"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Q&amp;A Entry</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
