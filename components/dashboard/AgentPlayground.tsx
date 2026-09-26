"use client";

import { useState } from "react";
import {
  Bot,
  CheckCircle2,
  CornerDownLeft,
  LoaderCircle,
  Moon,
  MessageSquare,
  Play,
  RotateCcw,
  Sparkles,
  Sun,
  User,
} from "lucide-react";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  matched_kb?: string;
  matched_source?: string;
  is_after_hours?: boolean;
};

type AgentPlaygroundProps = {
  receptionistName: string;
  greetingMessage: string;
  afterHoursGreeting: string;
  afterHoursEnabled: boolean;
};

export default function AgentPlayground({
  receptionistName,
  greetingMessage,
  afterHoursGreeting,
  afterHoursEnabled,
}: AgentPlaygroundProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial-greeting",
      sender: "bot",
      text: greetingMessage || "Hello, thanks for calling. How can I help you today?",
      matched_source: "Daytime Greeting",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [simulateNight, setSimulateNight] = useState(false);
  const [conversationContext, setConversationContext] = useState<{ last_topic?: string; booking_stage?: string }>({});

  const quickPrompts = [
    "Say hello",
    "What are your opening hours?",
    "Do you accept credit cards?",
    "Can I speak to a staff member?",
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input.trim();
    if (!text || loading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const lowerText = text.toLowerCase();
      const nextContext = {
        last_topic: /room|suite|availability|hotel room|reservation|table|apartment|unit|lease|emergency|urgent|payment|credit card|hours/.test(lowerText)
          ? lowerText
          : conversationContext.last_topic,
        booking_stage: /(book|reserve|reservation|booking)/.test(lowerText) && !/(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week|\d{1,2}[/-]\d{1,2})/.test(lowerText)
          ? "collecting_dates"
          : /(today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week|\d{1,2}[/-]\d{1,2})/.test(lowerText)
            ? "collecting_guests"
            : conversationContext.booking_stage,
      };
      setConversationContext(nextContext);

      const res = await fetch("/api/receptionist/playground", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          simulateAfterHours: simulateNight,
          conversationContext: nextContext,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const botMsg: Message = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: data.response,
          matched_kb: data.matched_kb,
          matched_source: data.matched_source,
          is_after_hours: data.is_after_hours,
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: "bot",
            text: "Sorry, I couldn't process that test request.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "bot",
          text: "Playground connection error. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: `greeting-${Date.now()}`,
        sender: "bot",
        text: simulateNight && afterHoursEnabled ? afterHoursGreeting : greetingMessage,
        matched_source: simulateNight && afterHoursEnabled ? "After-Hours Nighttime Greeting" : "Daytime Greeting",
        is_after_hours: simulateNight,
      },
    ]);
  };

  const toggleNightMode = (enabled: boolean) => {
    setSimulateNight(enabled);
    setMessages([
      {
        id: `greeting-switched-${Date.now()}`,
        sender: "bot",
        text: enabled && afterHoursEnabled ? afterHoursGreeting : greetingMessage,
        matched_source: enabled && afterHoursEnabled ? "After-Hours Nighttime Greeting" : "Daytime Greeting",
        is_after_hours: enabled,
      },
    ]);
  };

  return (
    <section className="panel space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ededf1] pb-4">
        <div className="section-title">
          <span>
            <Play className="size-5" />
          </span>
          <div>
            <h2 className="flex items-center gap-2">
              Agent Playground
              <span className="rounded-full bg-[#7073aa]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#7073aa] uppercase">
                Interactive Simulator
              </span>
            </h2>
            <p>Test your AI receptionist's responses in real-time without making phone calls.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Nighttime Simulation Toggle */}
          <button
            type="button"
            onClick={() => toggleNightMode(!simulateNight)}
            className={`flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors border ${
              simulateNight
                ? "bg-[#18181c] text-amber-300 border-amber-500/30"
                : "bg-[#f0f1f6] text-[#555760] border-[#dedfe6] hover:bg-[#e4e5ee]"
            }`}
          >
            {simulateNight ? <Moon className="size-3.5 text-amber-300" /> : <Sun className="size-3.5 text-amber-500" />}
            <span>{simulateNight ? "Night Mode Active" : "Simulate Night Mode"}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="secondary-button text-xs py-1.5 px-3"
            title="Reset conversation"
          >
            <RotateCcw className="size-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Quick Prompts Bar */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-[#73757f]">Try prompt:</span>
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(prompt)}
            className="rounded-lg bg-[#f0f1f6] px-2.5 py-1 text-[#555760] hover:bg-[#7073aa] hover:text-white transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="rounded-2xl border border-[#dedfe6] bg-[#f7f8fc] p-4 min-h-[260px] max-h-[380px] overflow-y-auto space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 text-xs leading-relaxed ${
              msg.sender === "user" ? "flex-row-reverse" : ""
            }`}
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                msg.sender === "user"
                  ? "bg-[#202024] text-white"
                  : "bg-[#7073aa] text-white"
              }`}
            >
              {msg.sender === "user" ? <User className="size-3.5" /> : <Bot className="size-3.5" />}
            </span>

            <div className="max-w-[84%] space-y-1">
              <div
                className={`rounded-2xl p-3 shadow-sm ${
                  msg.sender === "user"
                    ? "bg-[#202024] text-white rounded-tr-none"
                    : "bg-white border border-[#dedfe6] text-[#202024] rounded-tl-none"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>

              {/* Grounding Source Badges */}
              {msg.matched_kb && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  <CheckCircle2 className="size-3" /> Grounded in KB: {msg.matched_kb}
                </span>
              )}
              {msg.matched_source && !msg.matched_kb && (
                <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                  <Sparkles className="size-3" /> Source: {msg.matched_source}
                </span>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#73757f]">
            <LoaderCircle className="size-3.5 animate-spin text-[#7073aa]" />
            <span>{receptionistName || "AI Receptionist"} is thinking...</span>
          </div>
        )}
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Type a message to test ${receptionistName || "AI Receptionist"}...`}
          className="field-input flex-1"
        />
        <button type="submit" disabled={loading || !input.trim()} className="primary-button min-h-[2.9rem] px-4">
          <CornerDownLeft className="size-4" /> Send
        </button>
      </form>
    </section>
  );
}
