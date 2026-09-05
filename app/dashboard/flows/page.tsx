"use client";

import React, { useState } from "react";
import {
  GitFork,
  Save,
  CheckCircle2,
  ChevronRight,
  Layers,
  ArrowDown,
  Trash2
} from "lucide-react";

interface FlowNode {
  id: string;
  type: "start" | "intent" | "condition" | "tool" | "transfer" | "end";
  title: string;
  description: string;
  config: Record<string, string>;
}

const INITIAL_NODES: FlowNode[] = [
  {
    id: "n-1",
    type: "start",
    title: "1. Inbound SIP Call Trigger",
    description: "Accept call from Twilio gateway on trunk +1 (888) 400-8942.",
    config: { provider: "Twilio SIP Gateway", greeting: "Welcome to Grand Meridian Resort & Spa." }
  },
  {
    id: "n-2",
    type: "intent",
    title: "2. Realtime Intent Router",
    description: "Classify caller speech into Room Reservation, Late Checkout, or Escalation.",
    config: { model: "GPT-4o Realtime", fallbackIntent: "general_concierge" }
  },
  {
    id: "n-3",
    type: "condition",
    title: "3. VIP Guest Loyalty Check",
    description: "Lookup caller phone in Oracle Opera PMS for VIP Gold/Platinum tier.",
    config: { condition: "customer.vipTier IN ['gold', 'platinum']" }
  },
  {
    id: "n-4",
    type: "tool",
    title: "4. Execute Opera PMS Tool",
    description: "Check suite availability and calculate package pricing.",
    config: { toolName: "check_room_availability", timeoutMs: "1500" }
  },
  {
    id: "n-5",
    type: "transfer",
    title: "5. Warm Transfer Handoff",
    description: "Transfer to Duty Manager if flight delayed or escalation triggered.",
    config: { targetNumber: "+1 (305) 555-0199", whisperMessage: "Escalated flight delay guest." }
  },
  {
    id: "n-6",
    type: "end",
    title: "6. Complete & Send SMS Summary",
    description: "Send SMS confirmation link and terminate call gracefully.",
    config: { smsTemplate: "Reservation Confirmed: {bookingRef}" }
  }
];

export default function VisualFlowBuilderPage() {
  const [nodes, setNodes] = useState<FlowNode[]>(INITIAL_NODES);
  const [selectedNode, setSelectedNode] = useState<FlowNode>(INITIAL_NODES[1]);
  const [flowVersion, setFlowVersion] = useState("v2.4 (Published)");
  const [isSaved, setIsSaved] = useState(false);

  const handleNodeClick = (node: FlowNode) => {
    setSelectedNode(node);
  };

  const handleSaveFlow = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const getNodeBadgeColor = (type: FlowNode["type"]) => {
    switch (type) {
      case "start":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "intent":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "condition":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "tool":
        return "bg-cyan-50 text-cyan-800 border-cyan-200";
      case "transfer":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "end":
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div className="space-y-6 text-slate-900 font-sans">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
            <GitFork className="w-3.5 h-3.5 text-[#a855f7]" />
            <span>Visual Conversation Orchestration Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Conversation Flow Builder
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Design, validate, and publish custom node-based call paths for Victoria AI Receptionist.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-purple-700 font-bold">
            {flowVersion}
          </span>
          <button
            onClick={handleSaveFlow}
            className="px-5 py-2.5 rounded-2xl bg-[#a855f7] hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-500/20 flex items-center gap-2 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Publish Flow</span>
          </button>
        </div>
      </div>

      {isSaved && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Flow published successfully! Active trunk #8942 re-routed to Version v2.4.</span>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Canvas (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-slate-200/90 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#a855f7]" />
              <span>Active Call Logic Sequence</span>
            </h2>
            <span className="text-xs text-slate-400 font-bold">{nodes.length} Connected Nodes</span>
          </div>

          <div className="space-y-4">
            {nodes.map((node, index) => {
              const isSelected = selectedNode.id === node.id;
              return (
                <React.Fragment key={node.id}>
                  <div
                    onClick={() => handleNodeClick(node)}
                    className={`p-5 rounded-3xl cursor-pointer border transition-all ${
                      isSelected
                        ? "bg-purple-50/80 border-purple-300 shadow-sm ring-1 ring-purple-300"
                        : "bg-slate-50/60 border-slate-200/80 hover:bg-slate-100/70"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-full border uppercase ${getNodeBadgeColor(node.type)}`}>
                        {node.type} node
                      </span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? "rotate-90 text-[#a855f7]" : "text-slate-400"}`} />
                    </div>

                    <h3 className="text-sm font-extrabold text-slate-900">{node.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{node.description}</p>
                  </div>

                  {index < nodes.length - 1 && (
                    <div className="flex justify-center my-1">
                      <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
                        <ArrowDown className="w-3.5 h-3.5 text-[#a855f7]" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right Column: Node Inspector (5 cols) */}
        <div className="lg:col-span-5 flex flex-col rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm min-h-[600px]">
          
          <div className="p-6 border-b border-slate-100 bg-slate-50/70">
            <span className={`text-[10px] font-bold px-3 py-1 rounded-full border uppercase ${getNodeBadgeColor(selectedNode.type)}`}>
              {selectedNode.type} Node Settings
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 mt-2">{selectedNode.title}</h2>
            <p className="text-xs text-slate-500 mt-1">{selectedNode.description}</p>
          </div>

          <div className="flex-1 p-6 space-y-4 text-xs overflow-y-auto font-medium">
            <div className="space-y-1.5">
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Node Title</label>
              <input
                type="text"
                value={selectedNode.title}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedNode((prev) => ({ ...prev, title: val }));
                  setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, title: val } : n)));
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-slate-700 font-bold uppercase tracking-wider text-[10px]">Description / Directive</label>
              <textarea
                rows={3}
                value={selectedNode.description}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedNode((prev) => ({ ...prev, description: val }));
                  setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, description: val } : n)));
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-purple-400 focus:outline-none font-sans"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-3">
              <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block">Node Configuration Bindings</span>
              {Object.entries(selectedNode.config).map(([key, val]) => (
                <div key={key} className="space-y-1">
                  <label className="block text-slate-500 font-mono text-[11px]">{key}:</label>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => {
                      const newVal = e.target.value;
                      const newConfig = { ...selectedNode.config, [key]: newVal };
                      setSelectedNode((prev) => ({ ...prev, config: newConfig }));
                      setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, config: newConfig } : n)));
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-purple-700 focus:border-purple-400 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between text-xs">
            <span className="text-slate-400 font-mono">Node ID: {selectedNode.id}</span>
            <button
              onClick={() => {
                setNodes((prev) => prev.filter((n) => n.id !== selectedNode.id));
                if (nodes.length > 1) setSelectedNode(nodes[0]);
              }}
              className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-600 hover:text-white font-bold flex items-center gap-1.5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Node</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
