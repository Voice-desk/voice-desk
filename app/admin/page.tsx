"use client";

import React from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  TrendingUp,
  Building2,
  PhoneCall,
  Percent,
  CreditCard,
  Plus,
  ArrowRight,
  ShieldCheck,
  Radio,
  Clock,
  Download
} from "lucide-react";

export default function SignatureMasterPlatformOverview() {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
            <Radio className="w-3.5 h-3.5 text-indigo-600" />
            <span>Master NOC &amp; Platform Controller</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
            Super-Admin Platform Operations
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            Managing <strong className="text-slate-900">142 active hospitality tenant properties</strong> processing 184,200 monthly voice calls with 94.8% AI containment.
          </p>
        </div>

        <a
          href="/admin/properties"
          className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Provision Tenant Property</span>
        </a>
      </div>

      {/* Primary KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: MRR */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4 hover:border-indigo-300 transition-all">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <CreditCard className="w-4.5 h-4.5" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <TrendingUp className="w-3 h-3 mr-0.5 text-emerald-600" />
              <span>+14.2%</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Monthly Recurring Revenue</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">$48,250.00</p>
            <p className="text-xs text-slate-400 mt-1">Stripe Subscriptions &amp; Overages</p>
          </div>
        </div>

        {/* Card 2: Active Properties */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4 hover:border-indigo-300 transition-all">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <Building2 className="w-4.5 h-4.5" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <TrendingUp className="w-3 h-3 mr-0.5 text-emerald-600" />
              <span>+12 New</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Active Tenant Properties</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">142</p>
            <p className="text-xs text-slate-400 mt-1">Hotels, Resorts &amp; Dining</p>
          </div>
        </div>

        {/* Card 3: Total Voice Minutes */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4 hover:border-indigo-300 transition-all">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
              <PhoneCall className="w-4.5 h-4.5" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <TrendingUp className="w-3 h-3 mr-0.5 text-emerald-600" />
              <span>+28.4%</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">AI Voice Minutes Processed</span>
            <p className="text-3xl font-black text-slate-900 font-mono tracking-tight mt-1">184,200</p>
            <p className="text-xs text-slate-400 mt-1">Sub-300ms neural audio stream</p>
          </div>
        </div>

        {/* Card 4: Solid Sapphire Revenue Card */}
        <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-blue-800 rounded-2xl p-6 text-white shadow-lg shadow-indigo-600/20 space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold backdrop-blur-xs">
              <span>Target Met</span>
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-200 block">AI Containment Rate</span>
            <p className="text-3xl font-black text-white font-mono tracking-tight mt-1">94.8%</p>
            <p className="text-xs text-indigo-200 mt-1">Zero human staff intervention</p>
          </div>
        </div>
      </div>

      {/* Tenant Directory Overview */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Recent Hospitality Tenant Onboardings</h2>
            <p className="text-xs text-slate-500 mt-0.5">Latest properties provisioned on the platform.</p>
          </div>
          <a href="/admin/properties" className="text-xs font-bold text-indigo-600 hover:underline flex items-center space-x-1">
            <span>View All 142 Properties</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">Property Name</th>
                <th className="py-3 px-3">Location</th>
                <th className="py-3 px-3">Subscription Tier</th>
                <th className="py-3 px-3">Call Volume (30d)</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: "Grand Meridian Oceanfront Resort", loc: "Miami, FL", plan: "Enterprise ($199/mo)", volume: "1,284 min", status: "Active" },
                { name: "Danube Boutique Hotel", loc: "Vienna, Austria", plan: "Growth ($99/mo)", volume: "742 min", status: "Active" },
                { name: "Cedar & Co Fine Dining", loc: "Lagos, Nigeria", plan: "Starter ($49/mo)", volume: "420 min", status: "Active" }
              ].map((p, i) => (
                <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-900">{p.name}</td>
                  <td className="py-3 px-3 text-slate-600 font-mono">{p.loc}</td>
                  <td className="py-3 px-3 text-indigo-600 font-bold">{p.plan}</td>
                  <td className="py-3 px-3 text-slate-600 font-mono">{p.volume}</td>
                  <td className="py-3 px-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      ● {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
