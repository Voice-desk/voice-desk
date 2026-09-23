"use client";

import { useMemo, useState } from "react";
import {
  BookOpenText,
  Building2,
  Check,
  Edit2,
  HelpCircle,
  LoaderCircle,
  Plus,
  Save,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import SelfLearningInbox from "./SelfLearningInbox";

type Hours = Array<{ day: number; open: boolean; from: string; to: string }>;
type Business = {
  name: string;
  business_type: "hotel" | "restaurant" | "apartment" | "other";
  address: string;
  country: string | null;
  timezone: string | null;
  contact_email: string;
  description: string;
  opening_hours: Hours;
  services: string;
  policies: string;
};

type Entry = {
  id: string;
  title: string;
  content: string;
  category: "General" | "Hours" | "Services" | "Policies";
  is_published: boolean;
};

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Pre-populated FAQ templates for 1-click addition
const FAQ_TEMPLATES = [
  {
    title: "What payment methods are accepted?",
    content: "We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, and cash on site.",
    category: "Policies" as const,
  },
  {
    title: "Is parking available on site?",
    content: "Yes, free dedicated customer parking is available on site for all guests.",
    category: "Services" as const,
  },
  {
    title: "What is the cancellation or reschedule policy?",
    content: "Cancellations or modifications can be made up to 24 hours prior without penalty.",
    category: "Policies" as const,
  },
  {
    title: "Do you offer emergency or after-hours service?",
    content: "For urgent assistance after business hours, call our emergency line or leave a voice message for priority callback.",
    category: "General" as const,
  },
];

export default function BusinessClient({
  initial,
  initialEntries,
}: {
  initial: Business;
  initialEntries: Entry[];
}) {
  const [form, setForm] = useState(initial);
  const [entries, setEntries] = useState(initialEntries);
  const [draft, setDraft] = useState({
    title: "",
    content: "",
    category: "General" as Entry["category"],
  });

  // Edit state for existing entry
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const update = <K extends keyof Business>(key: K, value: Business[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function saveBusiness() {
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/business", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        country: form.country || "",
        timezone: form.timezone || "",
      }),
    });
    const result = await response.json();
    setMessage(
      response.ok
        ? "Business details saved. Publish the receptionist to apply them to calls."
        : result.error
    );
    setBusy(false);
  }

  async function addEntry(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/knowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...draft, is_published: true }),
    });
    const result = await response.json();
    if (response.ok) {
      setEntries((current) => [result.entry, ...current]);
      setDraft({ title: "", content: "", category: "General" });
    } else setMessage(result.error);
    setBusy(false);
  }

  async function addTemplate(tpl: typeof FAQ_TEMPLATES[0]) {
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/knowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...tpl, is_published: true }),
    });
    const result = await response.json();
    if (response.ok) {
      setEntries((current) => [result.entry, ...current]);
    } else setMessage(result.error);
    setBusy(false);
  }

  async function updateEntry(event: React.FormEvent) {
    event.preventDefault();
    if (!editingEntry) return;
    setBusy(true);
    setMessage("");
    const response = await fetch(`/api/knowledge/${editingEntry.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editingEntry.title,
        content: editingEntry.content,
        category: editingEntry.category,
        is_published: editingEntry.is_published,
      }),
    });
    const result = await response.json();
    if (response.ok) {
      setEntries((current) =>
        current.map((e) => (e.id === editingEntry.id ? result.entry : e))
      );
      setEditingEntry(null);
    } else setMessage(result.error);
    setBusy(false);
  }

  async function removeEntry(id: string) {
    const response = await fetch(`/api/knowledge/${id}`, { method: "DELETE" });
    if (response.ok) setEntries((current) => current.filter((entry) => entry.id !== id));
  }

  function updateHours(day: number, field: "open" | "from" | "to", value: boolean | string) {
    update(
      "opening_hours",
      form.opening_hours.map((item) => (item.day === day ? { ...item, [field]: value } : item))
    );
  }

  // Filtered knowledge entries
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesSearch =
        searchQuery === "" ||
        entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === "All" || entry.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [entries, searchQuery, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Business details</p>
          <h1>Give the AI facts it can trust.</h1>
          <p>Hours, services, policies, and short answers live together here.</p>
        </div>
      </div>

      {message && <div className="notice">{message}</div>}

      {/* Business Profile Panel */}
      <section className="panel space-y-6">
        <div className="section-title">
          <span>
            <Building2 className="size-5" />
          </span>
          <div>
            <h2>Business profile</h2>
            <p>The source of truth used on every call.</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field-label">
            Business name
            <input
              className="field-input"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </label>
          <label className="field-label">
            Business type
            <select
              className="field-input"
              value={form.business_type}
              onChange={(e) =>
                update("business_type", e.target.value as Business["business_type"])
              }
            >
              <option value="hotel">Hotel</option>
              <option value="restaurant">Restaurant</option>
              <option value="apartment">Apartment</option>
              <option value="other">Other service business</option>
            </select>
          </label>
          <label className="field-label sm:col-span-2">
            Address
            <input
              className="field-input"
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
            />
          </label>
          <label className="field-label">
            Country code
            <input
              className="field-input uppercase"
              maxLength={2}
              value={form.country || ""}
              onChange={(e) => update("country", e.target.value.toUpperCase())}
              placeholder="NG"
            />
          </label>
          <label className="field-label">
            IANA timezone
            <input
              className="field-input"
              value={form.timezone || ""}
              onChange={(e) => update("timezone", e.target.value)}
              placeholder="Africa/Lagos"
            />
          </label>
          <label className="field-label sm:col-span-2">
            Description
            <textarea
              className="field-input min-h-24"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
            />
          </label>
          <label className="field-label">
            Services and prices
            <textarea
              className="field-input min-h-36"
              value={form.services}
              onChange={(e) => update("services", e.target.value)}
              placeholder="List only current services and confirmed prices."
            />
          </label>
          <label className="field-label">
            Policies
            <textarea
              className="field-input min-h-36"
              value={form.policies}
              onChange={(e) => update("policies", e.target.value)}
              placeholder="Cancellation, arrival, refund, pet, or service policies."
            />
          </label>
        </div>

        <div>
          <p className="field-label mb-3">Opening hours</p>
          <div className="grid gap-2">
            {form.opening_hours.map((item) => (
              <div className="hours-row" key={item.day}>
                <label className="flex items-center gap-2 font-bold">
                  <input
                    type="checkbox"
                    checked={item.open}
                    onChange={(e) => updateHours(item.day, "open", e.target.checked)}
                    className="accent-[#7073aa]"
                  />
                  {dayNames[item.day]}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    disabled={!item.open}
                    value={item.from}
                    onChange={(e) => updateHours(item.day, "from", e.target.value)}
                  />
                  <span>to</span>
                  <input
                    type="time"
                    disabled={!item.open}
                    value={item.to}
                    onChange={(e) => updateHours(item.day, "to", e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button onClick={saveBusiness} disabled={busy} className="primary-button">
            {busy ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save business details
          </button>
        </div>
      </section>

      {/* Self-Learning Knowledge Inbox */}
      <SelfLearningInbox
        onAddEntry={async (data) => {
          const response = await fetch("/api/knowledge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, is_published: true }),
          });
          const result = await response.json();
          if (response.ok) {
            setEntries((current) => [result.entry, ...current]);
          } else {
            throw new Error(result.error || "Failed to add knowledge entry.");
          }
        }}
      />

      {/* Upgraded Knowledge Base Panel */}
      <section className="panel space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="section-title">
            <span>
              <BookOpenText className="size-5" />
            </span>
            <div>
              <h2>Knowledge Base</h2>
              <p>Add exact answers callers ask for to ground the AI assistant.</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-[#f0f1f6] px-3 py-1.5 text-xs font-bold text-[#62659a]">
            <Sparkles className="size-4" />
            <span>{entries.length} Active Answers Grounded</span>
          </div>
        </div>

        {/* FAQ Template Presets */}
        <div className="space-y-3 rounded-2xl bg-[#f7f8fc] p-4 border border-[#e5e6f0]">
          <p className="text-xs font-bold text-[#20212b] flex items-center gap-1.5">
            <HelpCircle className="size-4 text-[#7073aa]" /> Quick FAQ Templates
          </p>
          <div className="flex flex-wrap gap-2">
            {FAQ_TEMPLATES.map((tpl, i) => (
              <button
                key={i}
                type="button"
                onClick={() => addTemplate(tpl)}
                className="rounded-xl border border-[#dcdde8] bg-white px-3 py-1.5 text-xs font-medium text-[#565766] hover:border-[#7073aa] hover:text-[#7073aa] transition-colors"
              >
                + {tpl.title}
              </button>
            ))}
          </div>
        </div>

        {/* Add Knowledge Form */}
        <form
          onSubmit={addEntry}
          className="grid gap-3 rounded-3xl bg-[#f0f1f6] p-5 sm:grid-cols-[1fr_160px_auto]"
        >
          <input
            className="field-input"
            required
            minLength={3}
            placeholder="Question or topic (e.g. Do you accept credit cards?)"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
          <select
            className="field-input"
            value={draft.category}
            onChange={(e) =>
              setDraft({ ...draft, category: e.target.value as Entry["category"] })
            }
          >
            {["General", "Hours", "Services", "Policies"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <button className="secondary-button sm:row-span-2">
            <Plus className="size-4" />
            Add answer
          </button>
          <textarea
            className="field-input min-h-24 sm:col-span-2"
            required
            minLength={3}
            placeholder="Approved answer for AI receptionist..."
            value={draft.content}
            onChange={(e) => setDraft({ ...draft, content: e.target.value })}
          />
        </form>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#898a94]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search knowledge entries..."
              className="w-full rounded-xl border border-[#dedfe6] bg-[#f8f9fc] py-1.5 pl-9 pr-3 text-xs text-[#1a1b24] focus:outline-none focus:ring-2 focus:ring-[#7073aa]/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {["All", "General", "Hours", "Services", "Policies"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3 py-1.5 transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#7073aa] text-white font-bold"
                    : "bg-[#f0f1f6] text-[#656773] hover:bg-[#e4e5ee]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Knowledge Entry List */}
        <div className="data-list">
          {filteredEntries.length ? (
            filteredEntries.map((entry) => (
              <article key={entry.id} className="data-row">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-bold">{entry.title}</p>
                    <span className="call-status">{entry.category}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-[#73757f]">{entry.content}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingEntry(entry)}
                    aria-label="Edit entry"
                    className="grid size-9 place-items-center rounded-xl border border-[#dedfe6] text-[#66699f] hover:bg-[#f0f1f6]"
                  >
                    <Edit2 className="size-4" />
                  </button>
                  <button
                    onClick={() => removeEntry(entry.id)}
                    aria-label="Delete entry"
                    className="grid size-9 place-items-center rounded-xl border border-[#dedfe6] text-[#a45568] hover:bg-rose-50"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </article>
            ))
          ) : (
            <p className="p-8 text-center text-sm text-[#73757f]">
              {searchQuery || selectedCategory !== "All"
                ? "No knowledge entries match your filter."
                : "No quick answers added yet."}
            </p>
          )}
        </div>
      </section>

      {/* Edit Entry Modal */}
      {editingEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#eeeef4] pb-4">
              <h3 className="font-display text-lg font-bold">Edit Knowledge Answer</h3>
              <button
                onClick={() => setEditingEntry(null)}
                className="grid size-8 place-items-center rounded-xl bg-[#f0f1f6] text-[#62646e]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={updateEntry} className="space-y-4">
              <label className="field-label">
                Question / Topic
                <input
                  className="field-input"
                  required
                  value={editingEntry.title}
                  onChange={(e) => setEditingEntry({ ...editingEntry, title: e.target.value })}
                />
              </label>

              <label className="field-label">
                Category
                <select
                  className="field-input"
                  value={editingEntry.category}
                  onChange={(e) =>
                    setEditingEntry({
                      ...editingEntry,
                      category: e.target.value as Entry["category"],
                    })
                  }
                >
                  {["General", "Hours", "Services", "Policies"].map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </label>

              <label className="field-label">
                Approved Answer
                <textarea
                  className="field-input min-h-28"
                  required
                  value={editingEntry.content}
                  onChange={(e) => setEditingEntry({ ...editingEntry, content: e.target.value })}
                />
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingEntry(null)}
                  className="secondary-button"
                >
                  Cancel
                </button>
                <button type="submit" disabled={busy} className="primary-button">
                  {busy ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
