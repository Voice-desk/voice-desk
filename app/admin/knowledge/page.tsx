"use client";

import React, { useState } from "react";
import { Sparkles, Plus, CheckCircle2, RefreshCw, AlertTriangle, ShieldCheck, Edit3, Trash2, Search, X, Save } from "lucide-react";

interface GlobalQAEntry {
  id: string;
  property: string;
  question: string;
  answer: string;
}

export default function MasterKnowledgeBasePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [globalNotice, setGlobalNotice] = useState("");
  const [injected, setInjected] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const [qaEntries, setQaEntries] = useState<GlobalQAEntry[]>([
    { id: "QA-101", property: "Grand Meridian Oceanfront Resort", question: "What is your check-in and check-out policy?", answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in or late check-out can be requested via front desk." },
    { id: "QA-102", property: "Grand Meridian Oceanfront Resort", question: "Do you offer parking or valet services?", answer: "Yes, secure underground valet parking is available for $15 per night with 24/7 in/out access." },
    { id: "QA-103", property: "Danube Boutique Hotel", question: "What time is breakfast served?", answer: "Complimentary Viennese breakfast buffet is served daily from 6:30 AM to 10:30 AM on the garden terrace." }
  ]);

  const [editingQA, setEditingQA] = useState<GlobalQAEntry | null>(null);

  const handleInjectPolicy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalNotice.trim()) return;
    setInjected(true);
    setTimeout(() => setInjected(false), 4000);
  };

  const handleSaveQAEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQA) return;

    setQaEntries(qaEntries.map(q => q.id === editingQA.id ? editingQA : q));
    setEditingQA(null);
    setNotification("Knowledge Base Q&A updated & re-indexed!");
    setTimeout(() => setNotification(null), 4000);
  };

  const handleDeleteQA = (id: string) => {
    setQaEntries(qaEntries.filter(q => q.id !== id));
    setNotification("Knowledge base entry deleted.");
    setTimeout(() => setNotification(null), 4000);
  };

  const filtered = qaEntries.filter(q =>
    q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.property.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Master Knowledge Index &amp; AI Prompt Injector</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Master Knowledge Base Repository</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Platform-wide AI knowledge repository with real-time Q&amp;A edit controls and global emergency policy injection.</p>
        </div>

        <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1.5 rounded-2xl border border-indigo-200 self-start sm:self-auto">
          142 Tenant Repositories Synced
        </span>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {injected && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Emergency Policy Injected! All 142 AI Receptionist neural models updated in real-time.</span>
        </div>
      )}

      {/* Global Injector Box */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span>Platform-Wide Emergency Policy Injector</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Inject urgent announcements (e.g. regional weather alerts, holiday shifts) into ALL tenant AI receptionists.</p>
          </div>
        </div>

        <form onSubmit={handleInjectPolicy} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
              Global Emergency Policy Notice
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Due to regional coastal advisories, late checkout is extended for all guests..."
              value={globalNotice}
              onChange={(e) => setGlobalNotice(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none focus:ring-1 focus:ring-indigo-600"
              required
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Inject Global Policy Override</span>
          </button>
        </form>
      </div>

      {/* Master Q&A Repository Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search Q&A across all properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none font-medium"
            />
          </div>

          <span className="text-xs text-slate-500 font-semibold">Showing {filtered.length} entries</span>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-100 px-2.5 py-0.5 rounded">
                  {item.property}
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setEditingQA(item)}
                    className="p-1 text-slate-400 hover:text-indigo-600"
                    title="Edit Entry"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteQA(item.id)}
                    className="p-1 text-slate-400 hover:text-rose-600"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h4 className="font-bold text-slate-900 text-xs">Q: {item.question}</h4>
              <p className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                A: {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Q&A Modal */}
      {editingQA && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900">Edit Q&amp;A Entry ({editingQA.property})</h3>
              <button onClick={() => setEditingQA(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQAEdit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Question</label>
                <input
                  type="text"
                  value={editingQA.question}
                  onChange={(e) => setEditingQA({ ...editingQA, question: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">AI Spoken Answer</label>
                <textarea
                  rows={3}
                  value={editingQA.answer}
                  onChange={(e) => setEditingQA({ ...editingQA, answer: e.target.value })}
                  className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditingQA(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center justify-center space-x-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Entry</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
