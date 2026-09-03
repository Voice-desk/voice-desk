"use client";

import React from "react";
import { Workflow, Plus, GitBranch } from "lucide-react";

export default function ConversationFlowsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Conversation Flow Trees</h1>
          <p className="text-xs text-slate-500 mt-1">Design visual branching logic for caller greetings, booking prompts, and manager transfers.</p>
        </div>
        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-1.5">
          <Plus className="w-4 h-4" />
          <span>New Flow Tree</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
        <h2 className="text-sm font-extrabold text-slate-900">Active Voice Call Workflows</h2>
        <div className="space-y-3">
          {[
            { name: "Main Front Desk Greeting & PMS Lookup", nodes: "12 Steps", status: "Active Default Flow" },
            { name: "After-Hours Late Arrival Routing", nodes: "6 Steps", status: "Active (10 PM - 7 AM)" },
            { name: "VIP Guest Priority Transfer", nodes: "4 Steps", status: "Active" }
          ].map((f, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                  <Workflow className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-slate-900 text-xs block">{f.name}</span>
                  <span className="text-[11px] text-slate-500">{f.nodes}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {f.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
