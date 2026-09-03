"use client";

import React, { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  CheckCircle2,
  ShieldCheck,
  X,
  Sliders,
  ExternalLink,
  Save,
  Edit3,
  Phone,
  Mic,
  KeyRound,
  CreditCard,
  Building,
  AlertCircle
} from "lucide-react";

interface TenantProperty {
  id: string;
  name: string;
  location: string;
  timezone: string;
  ownerEmail: string;
  plan: "Starter" | "Growth" | "Enterprise";
  monthlyMinutesLimit: number;
  overageRate: string;
  lines: string;
  sipUri: string;
  fallbackPhone: string;
  voice: string;
  greeting: string;
  operaClientId: string;
  operaHotelId: string;
  status: "Active" | "Past Due" | "Suspended";
}

export default function MasterTenantPropertiesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showProvisionModal, setShowProvisionModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<TenantProperty | null>(null);
  const [activeEditTab, setActiveEditTab] = useState<"profile" | "telephony" | "ai" | "pms" | "billing">("profile");
  const [notification, setNotification] = useState<string | null>(null);

  const [properties, setProperties] = useState<TenantProperty[]>([
    {
      id: "PROP-001",
      name: "Grand Meridian Oceanfront Resort",
      location: "Miami, FL",
      timezone: "EST (America/New_York)",
      ownerEmail: "eleanor@grandmeridian.com",
      plan: "Enterprise",
      monthlyMinutesLimit: 5000,
      overageRate: "$0.08 / min",
      lines: "+1 (888) 400-8942",
      sipUri: "sip:grand-meridian@gateway.voicedesk-cloud.net",
      fallbackPhone: "+1 (305) 555-0199",
      voice: "Victoria (Warm Luxury Female)",
      greeting: "Good afternoon! Thank you for calling Grand Meridian Resort & Spa. My name is Victoria, your virtual receptionist. How may I assist your stay today?",
      operaClientId: "OPERA_CLIENT_894210",
      operaHotelId: "HOTEL_GA_8942",
      status: "Active"
    },
    {
      id: "PROP-002",
      name: "Danube Boutique Hotel",
      location: "Vienna, Austria",
      timezone: "CET (Europe/Vienna)",
      ownerEmail: "ops@danubeboutique.at",
      plan: "Growth",
      monthlyMinutesLimit: 1500,
      overageRate: "$0.08 / min",
      lines: "+43 1 888 4001",
      sipUri: "sip:danube@gateway.voicedesk-cloud.net",
      fallbackPhone: "+43 1 555 0122",
      voice: "James (Polished British)",
      greeting: "Welcome to Danube Boutique Hotel. I am James, your AI concierge. I can reserve your room or table for dinner.",
      operaClientId: "OPERA_CLIENT_440192",
      operaHotelId: "HOTEL_DB_4401",
      status: "Active"
    },
    {
      id: "PROP-003",
      name: "Cedar & Co Fine Dining",
      location: "Lagos, Nigeria",
      timezone: "WAT (Africa/Lagos)",
      ownerEmail: "admin@cedardining.ng",
      plan: "Starter",
      monthlyMinutesLimit: 500,
      overageRate: "$0.10 / min",
      lines: "+234 1 888 4000",
      sipUri: "sip:cedar@gateway.voicedesk-cloud.net",
      fallbackPhone: "+234 803 555 0199",
      voice: "Elena (Multilingual European)",
      greeting: "Good evening! Welcome to Cedar & Co Fine Dining. How can I assist with your table reservation tonight?",
      operaClientId: "OPERA_CLIENT_234001",
      operaHotelId: "REST_CC_2340",
      status: "Active"
    }
  ]);

  const [newProperty, setNewProperty] = useState({
    name: "",
    location: "",
    ownerEmail: "",
    plan: "Growth" as "Starter" | "Growth" | "Enterprise"
  });

  const handleProvision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProperty.name.trim()) return;

    const created: TenantProperty = {
      id: `PROP-${Date.now()}`,
      name: newProperty.name.trim(),
      location: newProperty.location.trim() || "Global Location",
      timezone: "EST (America/New_York)",
      ownerEmail: newProperty.ownerEmail.trim() || "manager@hotel.com",
      plan: newProperty.plan,
      monthlyMinutesLimit: newProperty.plan === "Enterprise" ? 5000 : newProperty.plan === "Growth" ? 1500 : 500,
      overageRate: "$0.08 / min",
      lines: "+1 (888) 400-8942",
      sipUri: "sip:new-property@gateway.voicedesk-cloud.net",
      fallbackPhone: "+1 (305) 555-0199",
      voice: "Victoria (Warm Luxury Female)",
      greeting: "Good afternoon! Thank you for calling. How may I assist you today?",
      operaClientId: "OPERA_CLIENT_NEW",
      operaHotelId: "HOTEL_NEW",
      status: "Active"
    };

    setProperties([...properties, created]);
    setNewProperty({ name: "", location: "", ownerEmail: "", plan: "Growth" });
    setShowProvisionModal(false);
    setNotification("New tenant property provisioned successfully!");
    setTimeout(() => setNotification(null), 4000);
  };

  const handleSaveMasterOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty) return;

    setProperties(properties.map(p => p.id === editingProperty.id ? editingProperty : p));
    setEditingProperty(null);
    setNotification(`Master overrides saved for ${editingProperty.name}!`);
    setTimeout(() => setNotification(null), 4000);
  };

  const filtered = properties.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.ownerEmail.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold mb-2">
            <Building2 className="w-3.5 h-3.5" />
            <span>Master Multi-Tenant Management Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Tenant Properties &amp; Full Master Overrides</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Full editing control over property profiles, assigned SIP lines, AI greetings, Opera PMS API keys, and subscription limits.</p>
        </div>

        <button
          onClick={() => setShowProvisionModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Provision New Property</span>
        </button>
      </div>

      {notification && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center space-x-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{notification}</span>
        </div>
      )}

      {/* Directory Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by property, city, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 font-medium"
            />
          </div>

          <span className="text-xs text-slate-500 font-semibold">Showing {filtered.length} active tenant properties</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">Property Reference</th>
                <th className="py-3 px-3">Owner Contact</th>
                <th className="py-3 px-3">Plan Tier &amp; Limit</th>
                <th className="py-3 px-3">SIP Voice Line</th>
                <th className="py-3 px-3">AI Persona</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Master Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-3">
                    <span className="font-bold text-slate-900 block">{p.name}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{p.location}</span>
                  </td>
                  <td className="py-4 px-3 text-indigo-600 font-mono font-semibold">{p.ownerEmail}</td>
                  <td className="py-4 px-3">
                    <span className="font-bold text-slate-800 block">{p.plan} ($${p.plan === "Enterprise" ? "199" : p.plan === "Growth" ? "99" : "49"}/mo)</span>
                    <span className="text-[10px] font-mono text-slate-400">{p.monthlyMinutesLimit} min/mo</span>
                  </td>
                  <td className="py-4 px-3 text-slate-600 font-mono">{p.lines}</td>
                  <td className="py-4 px-3 text-slate-700 font-medium">{p.voice}</td>
                  <td className="py-4 px-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      p.status === "Active" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}>
                      ● {p.status}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingProperty(p);
                          setActiveEditTab("profile");
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] border border-slate-200 flex items-center space-x-1"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Master Override</span>
                      </button>

                      <a
                        href="/dashboard"
                        className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] flex items-center space-x-1 shadow-xs"
                        title="Impersonate Property Console"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Impersonate</span>
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* COMPREHENSIVE MULTI-TAB MASTER EDIT MODAL */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-2xl rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
                  Super-Admin Master Control Drawer
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">Master Edit: {editingProperty.name}</h3>
              </div>
              <button onClick={() => setEditingProperty(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="flex items-center space-x-1 bg-slate-100 p-1.5 rounded-2xl text-xs font-bold border border-slate-200/80 overflow-x-auto">
              {[
                { id: "profile", label: "Property Profile", icon: Building },
                { id: "telephony", label: "Telephony SIP", icon: Phone },
                { id: "ai", label: "AI Voice & Script", icon: Mic },
                { id: "pms", label: "Opera PMS Sync", icon: KeyRound },
                { id: "billing", label: "Billing & Limits", icon: CreditCard }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveEditTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1.5 shrink-0 ${
                      activeEditTab === tab.id
                        ? "bg-indigo-600 text-white font-bold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveMasterOverride} className="space-y-4 text-xs">
              {/* TAB 1: PROFILE */}
              {activeEditTab === "profile" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Legal Property Name</label>
                    <input
                      type="text"
                      value={editingProperty.name}
                      onChange={(e) => setEditingProperty({ ...editingProperty, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none font-semibold"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">City / Address</label>
                      <input
                        type="text"
                        value={editingProperty.location}
                        onChange={(e) => setEditingProperty({ ...editingProperty, location: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Timezone</label>
                      <input
                        type="text"
                        value={editingProperty.timezone}
                        onChange={(e) => setEditingProperty({ ...editingProperty, timezone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Owner Contact Email</label>
                    <input
                      type="email"
                      value={editingProperty.ownerEmail}
                      onChange={(e) => setEditingProperty({ ...editingProperty, ownerEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-indigo-600 font-mono focus:outline-none font-semibold"
                      required
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: TELEPHONY */}
              {activeEditTab === "telephony" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Assigned Virtual Phone Line</label>
                    <input
                      type="text"
                      value={editingProperty.lines}
                      onChange={(e) => setEditingProperty({ ...editingProperty, lines: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 font-bold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Twilio / Telnyx SIP URI</label>
                    <input
                      type="text"
                      value={editingProperty.sipUri}
                      onChange={(e) => setEditingProperty({ ...editingProperty, sipUri: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Emergency Human Fallback Line</label>
                    <input
                      type="text"
                      value={editingProperty.fallbackPhone}
                      onChange={(e) => setEditingProperty({ ...editingProperty, fallbackPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: AI VOICE */}
              {activeEditTab === "ai" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">ElevenLabs Neural Voice Model</label>
                    <select
                      value={editingProperty.voice}
                      onChange={(e) => setEditingProperty({ ...editingProperty, voice: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:outline-none"
                    >
                      <option value="Victoria (Warm Luxury Female)">Victoria (Warm Luxury Female)</option>
                      <option value="James (Polished British)">James (Polished British)</option>
                      <option value="Elena (Multilingual European)">Elena (Multilingual European)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Opening Phone Greeting Script</label>
                    <textarea
                      rows={3}
                      value={editingProperty.greeting}
                      onChange={(e) => setEditingProperty({ ...editingProperty, greeting: e.target.value })}
                      className="w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* TAB 4: PMS */}
              {activeEditTab === "pms" && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Oracle Opera OAuth Client ID</label>
                    <input
                      type="text"
                      value={editingProperty.operaClientId}
                      onChange={(e) => setEditingProperty({ ...editingProperty, operaClientId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Oracle Opera Resort / Hotel ID</label>
                    <input
                      type="text"
                      value={editingProperty.operaHotelId}
                      onChange={(e) => setEditingProperty({ ...editingProperty, operaHotelId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* TAB 5: BILLING */}
              {activeEditTab === "billing" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Subscription Plan</label>
                      <select
                        value={editingProperty.plan}
                        onChange={(e) => setEditingProperty({ ...editingProperty, plan: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-bold focus:outline-none"
                      >
                        <option value="Starter">Starter ($49/mo)</option>
                        <option value="Growth">Growth ($99/mo)</option>
                        <option value="Enterprise">Enterprise ($199/mo)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Account Status</label>
                      <select
                        value={editingProperty.status}
                        onChange={(e) => setEditingProperty({ ...editingProperty, status: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none"
                      >
                        <option value="Active">Active</option>
                        <option value="Past Due">Past Due</option>
                        <option value="Suspended">Suspended</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Monthly Included Minutes Limit</label>
                    <input
                      type="number"
                      value={editingProperty.monthlyMinutesLimit}
                      onChange={(e) => setEditingProperty({ ...editingProperty, monthlyMinutesLimit: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="pt-4 flex gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center justify-center space-x-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Master Overrides</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Provision Modal */}
      {showProvisionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-slate-900">Provision New Hospitality Tenant</h3>
              <button onClick={() => setShowProvisionModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleProvision} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Property / Hotel Name</label>
                <input
                  type="text"
                  placeholder="e.g. Royal Hawaiian Resort & Spa"
                  value={newProperty.name}
                  onChange={(e) => setNewProperty({ ...newProperty, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">City / Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Honolulu, HI"
                    value={newProperty.location}
                    onChange={(e) => setNewProperty({ ...newProperty, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Subscription Tier</label>
                  <select
                    value={newProperty.plan}
                    onChange={(e) => setNewProperty({ ...newProperty, plan: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                  >
                    <option value="Starter">Starter ($49/mo)</option>
                    <option value="Growth">Growth ($99/mo)</option>
                    <option value="Enterprise">Enterprise ($199/mo)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Owner Contact Email</label>
                <input
                  type="email"
                  placeholder="e.g. gm@royalhawaiian.com"
                  value={newProperty.ownerEmail}
                  onChange={(e) => setNewProperty({ ...newProperty, ownerEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none"
                  required
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowProvisionModal(false)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20"
                >
                  Provision &amp; Assign Line
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
