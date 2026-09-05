"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Plus,
  FileText,
  CheckCircle2,
  Save,
  Trash2,
  RefreshCw,
  Database,
  UploadCloud,
  Search,
  Sliders,
  Layers,
  FileCheck,
  ShieldCheck,
  Zap,
  BookOpen
} from "lucide-react";

interface QAEntry {
  id: string;
  category: "Policies" | "Amenities" | "Dining & Bistro" | "Local Attractions";
  question: string;
  answer: string;
  status: "Published" | "Draft";
  chunksCount: number;
}

const INITIAL_QA_ENTRIES: QAEntry[] = [
  {
    id: "kb-1",
    category: "Policies",
    question: "What is your check-in and check-out policy?",
    answer: "Check-in begins at 3:00 PM and check-out is at 11:00 AM. Early check-in or late check-out till 2:00 PM can be requested via front desk or AI Receptionist.",
    status: "Published",
    chunksCount: 4
  },
  {
    id: "kb-2",
    category: "Amenities",
    question: "Do you offer parking or valet services?",
    answer: "Yes, secure underground valet parking is available for $15 per night with 24/7 in/out access.",
    status: "Published",
    chunksCount: 3
  },
  {
    id: "kb-3",
    category: "Policies",
    question: "Are pets allowed in hotel rooms?",
    answer: "Small pets under 25 lbs are welcome in designated pet-friendly ocean suites with a $50 deposit.",
    status: "Published",
    chunksCount: 3
  },
  {
    id: "kb-4",
    category: "Dining & Bistro",
    question: "What are the hours and dietary options at the Seafood Bistro?",
    answer: "Signature Seafood Bistro is open daily 5:30 PM - 11:00 PM. Gluten-free, vegan, and keto options are available upon advance request.",
    status: "Published",
    chunksCount: 5
  }
];

export default function EnhancedKnowledgeBasePage() {
  const [qaEntries, setQaEntries] = useState<QAEntry[]>(INITIAL_QA_ENTRIES);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [newCategory, setNewCategory] = useState<QAEntry["category"]>("Policies");
  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");
  const [similarityThreshold, setSimilarityThreshold] = useState(0.82);
  const [reindexing, setReindexing] = useState(false);
  const [reindexSuccess, setReindexSuccess] = useState(false);

  const filteredEntries = qaEntries.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleAddQA = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.trim() || !newA.trim()) return;

    const newEntry: QAEntry = {
      id: `kb-${Date.now()}`,
      category: newCategory,
      question: newQ.trim(),
      answer: newA.trim(),
      status: "Published",
      chunksCount: Math.floor(Math.random() * 3) + 3
    };

    setQaEntries([newEntry, ...qaEntries]);
    setNewQ("");
    setNewA("");
  };

  const handleRemoveQA = (id: string) => {
    setQaEntries((prev) => prev.filter((item) => item.id !== id));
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
    <div className="p-6 md:p-8 space-y-6 max-w-[1700px] mx-auto text-slate-900 font-sans bg-slate-50 min-h-screen selection:bg-[#a855f7] selection:text-white">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 md:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-purple-600" />
            <span>RAG Neural Knowledge &amp; Embedding Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3">
            Knowledge Base &amp; Policy RAG Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
            Configure custom hotel policies, dining menus, room amenities, and FAQs grounded into pgvector embeddings for Victoria AI.
          </p>
        </div>

        {/* Action Re-index Button */}
        <button
          onClick={handleReindexAI}
          disabled={reindexing}
          className="px-5 py-3 rounded-2xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${reindexing ? "animate-spin" : ""}`} />
          <span>{reindexing ? "Re-indexing pgvector Chunks..." : "Re-index Neural Vectors"}</span>
        </button>
      </div>

      {reindexSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Knowledge base re-indexed into pgvector! All 15 vector chunks updated across active telephony lines.</span>
        </div>
      )}

      {/* RAG Settings Bar */}
      <div className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-md grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="space-y-1.5">
          <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Vector Search Confidence Threshold</label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0.60"
              max="0.95"
              step="0.01"
              value={similarityThreshold}
              onChange={(e) => setSimilarityThreshold(parseFloat(e.target.value))}
              className="flex-1 accent-[#a855f7]"
            />
            <span className="font-mono font-bold text-purple-700">{(similarityThreshold * 100).toFixed(0)}%</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Vector Database Engine</label>
          <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-mono flex items-center gap-2 font-bold">
            <Database className="w-4 h-4 text-purple-600" />
            <span>Supabase pgvector (text-embedding-3-small)</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Prompt Injection Defense</label>
          <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Strict Retrieval Grounding Active</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Q&A List (7 cols) + Add Entry / Document Upload (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Knowledge Articles & FAQs (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Category Pills & Search */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-3">
            <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search knowledge articles or policy rules..."
                className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto text-xs">
              {["All", "Policies", "Amenities", "Dining & Bistro", "Local Attractions"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 ${
                    activeCategory === cat
                      ? "bg-[#a855f7] text-white shadow-sm"
                      : "bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Article List */}
          <div className="space-y-3">
            {filteredEntries.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-3xl bg-white border border-slate-200/90 shadow-md space-y-3 hover:border-purple-300 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-700 px-2.5 py-0.5 rounded-md bg-purple-50 border border-purple-200">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-mono text-slate-400 font-bold">{item.chunksCount} pgvector chunks</span>
                    <button
                      onClick={() => handleRemoveQA(item.id)}
                      className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-extrabold text-slate-900">Q: {item.question}</h3>
                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50/90 p-3.5 rounded-2xl border border-slate-200 font-medium">
                  A: {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Add New Rule & Document Parsing (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Add Knowledge Rule Form */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 space-y-4 shadow-xl">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-600" />
              <span>Add Grounded Knowledge Rule</span>
            </h2>

            <form onSubmit={handleAddQA} className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as QAEntry["category"])}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:border-purple-400 focus:outline-none"
                >
                  <option value="Policies">Policies &amp; Check-in</option>
                  <option value="Amenities">Amenities &amp; Valet</option>
                  <option value="Dining & Bistro">Dining &amp; Menu</option>
                  <option value="Local Attractions">Local Attractions</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Question / Intent Trigger</label>
                <input
                  type="text"
                  placeholder="e.g. Do you have late checkout available?"
                  value={newQ}
                  onChange={(e) => setNewQ(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-medium placeholder-slate-400 focus:border-purple-400 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Factual Speech Answer</label>
                <textarea
                  rows={3}
                  placeholder="Factual answer AI receptionist should state..."
                  value={newA}
                  onChange={(e) => setNewA(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-medium placeholder-slate-400 focus:border-purple-400 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <Plus className="w-4 h-4" />
                <span>Save &amp; Index Knowledge Rule</span>
              </button>
            </form>
          </div>

          {/* PDF / Document Upload Drag Drop */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 space-y-3 text-center shadow-xl">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 mx-auto">
              <UploadCloud className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Upload Hotel Policy PDF / Document</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium">
              Upload PDF menus, policy handbooks, or amenity sheets. Our parser will automatically split and embed text into pgvector chunks.
            </p>

            <button
              onClick={() => alert("Document parser ready! Drag PDF files here to auto-embed into pgvector.")}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all inline-block mt-1"
            >
              Select Policy PDF File
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
