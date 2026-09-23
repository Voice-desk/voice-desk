"use client";

import { useEffect, useState } from "react";
import {
  BookPlus,
  BrainCircuit,
  CheckCircle2,
  HelpCircle,
  LoaderCircle,
  Plus,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";

type UnansweredItem = {
  id: string;
  call_id: string;
  question: string;
  caller_name: string;
  phone_number: string;
  suggested_category: "General" | "Hours" | "Services" | "Policies";
  created_at: string;
};

type SelfLearningInboxProps = {
  onAddEntry: (entry: {
    title: string;
    content: string;
    category: "General" | "Hours" | "Services" | "Policies";
  }) => Promise<void>;
};

export default function SelfLearningInbox({ onAddEntry }: SelfLearningInboxProps) {
  const [items, setItems] = useState<UnansweredItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeItem, setActiveItem] = useState<UnansweredItem | null>(null);
  const [answerContent, setAnswerContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchUnanswered = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/knowledge/unanswered");
      const data = await res.json();
      if (res.ok && data.items) {
        setItems(data.items);
      }
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchUnanswered();
  }, []);

  const handleOpenAddModal = (item: UnansweredItem) => {
    setActiveItem(item);
    setAnswerContent("");
  };

  const handleSaveToKB = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeItem || !answerContent.trim()) return;
    setSaving(true);
    try {
      await onAddEntry({
        title: activeItem.question,
        content: answerContent.trim(),
        category: activeItem.suggested_category,
      });

      // Remove from inbox
      setItems((prev) => prev.filter((i) => i.id !== activeItem.id));
      setSuccessMsg(`Added "${activeItem.question}" to Knowledge Base!`);
      setActiveItem(null);
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch {
      // Error
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4 rounded-3xl border border-[#d9d7ef] bg-gradient-to-br from-white via-[#f4f3fb] to-[#e8e7f7] p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#202024] text-[#cfccf0] shadow-md">
            <BrainCircuit className="size-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-lg font-bold text-[#202024]">Self-Learning Knowledge Inbox</h2>
              <span className="rounded-full bg-[#7073aa]/20 border border-[#7073aa]/30 px-2.5 py-0.5 text-[10px] font-bold text-[#55588b] uppercase">
                Continuous AI Improvement
              </span>
            </div>
            <p className="text-xs text-[#62646e]">
              Unanswered caller questions are automatically surfaced here. Add approved answers with 1-click.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchUnanswered}
          disabled={loading}
          className="secondary-button text-xs py-1.5 px-3 min-h-0 bg-white"
        >

            <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {successMsg && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-bold text-emerald-800">
          <CheckCircle2 className="size-4 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {/* Unanswered Cards */}
      <div className="space-y-3">
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm hover:border-[#7073aa]/40 transition-colors"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#7073aa]/10 px-2 py-0.5 text-[10px] font-bold text-[#50527c] uppercase">
                    {item.suggested_category}
                  </span>
                  <p className="text-xs text-[#898a94]">
                    From {item.caller_name} ({item.phone_number})
                  </p>
                </div>
                <p className="font-bold text-sm text-[#202024]">{item.question}</p>
              </div>

              <button
                type="button"
                onClick={() => handleOpenAddModal(item)}
                className="primary-button text-xs py-2 px-3 min-h-0 gap-1.5"
              >
                <BookPlus className="size-3.5" />
                1-Click Add to KB
              </button>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dedfe6] bg-white/50 p-6 text-center text-xs text-[#73757f]">
            No unanswered caller questions detected. Your AI receptionist is grounded and up to date!
          </div>
        )}
      </div>

      {/* Modal for 1-Click Add */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#eeeef4] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-5 text-[#7073aa]" />
                <h3 className="font-display text-base font-bold">Add to Knowledge Base</h3>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="grid size-8 place-items-center rounded-xl bg-[#f0f1f6] text-[#62646e]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveToKB} className="space-y-4">
              <div className="rounded-2xl bg-[#f0f1f6] p-3 text-xs space-y-1">
                <p className="font-bold text-[#73757f] uppercase text-[10px]">Caller Question</p>
                <p className="font-bold text-sm text-[#202024]">{activeItem.question}</p>
              </div>

              <label className="field-label">
                Approved Answer for AI Receptionist
                <textarea
                  className="field-input min-h-28"
                  required
                  placeholder="Type the exact answer your AI receptionist should use..."
                  value={answerContent}
                  onChange={(e) => setAnswerContent(e.target.value)}
                />
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="secondary-button text-xs"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving || !answerContent.trim()} className="primary-button text-xs">
                  {saving ? <LoaderCircle className="size-4 animate-spin" /> : <Plus className="size-4" />}
                  Save Answer to KB
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
