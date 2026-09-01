"use client";

import React, { useState } from "react";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  Building,
  FileText,
  Clock,
  Briefcase,
  Phone,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  HelpCircle
} from "lucide-react";

interface ServiceOffering {
  id: string;
  name: string;
  category: "Room Type" | "Menu Category" | "Event Venue" | "Spa Service";
  priceModel: string;
  price: number;
  available: boolean;
}

export default function WorkspaceSettingsView() {
  const [registration, setRegistration] = useState({
    legalName: "Grand Azure Resort & Spa Ltd.",
    corporateId: "RC-8942104-US",
    contactEmail: "ops@grandazure.com"
  });

  const [profile, setProfile] = useState({
    tagline: "Luxury Oceanfront Hospitality & Fine Dining",
    streetAddress: "450 Ocean Drive, Suite 12",
    city: "Miami",
    state: "Florida",
    country: "United States",
    postalCode: "33139"
  });

  const [hours, setHours] = useState([
    { day: "Monday", openTime: "08:00", closeTime: "22:00", is24Hours: true, isOpen: true },
    { day: "Tuesday", openTime: "08:00", closeTime: "22:00", is24Hours: true, isOpen: true },
    { day: "Wednesday", openTime: "08:00", closeTime: "22:00", is24Hours: true, isOpen: true },
    { day: "Thursday", openTime: "08:00", closeTime: "22:00", is24Hours: true, isOpen: true },
    { day: "Friday", openTime: "00:00", closeTime: "23:59", is24Hours: true, isOpen: true },
    { day: "Saturday", openTime: "00:00", closeTime: "23:59", is24Hours: true, isOpen: true },
    { day: "Sunday", openTime: "00:00", closeTime: "23:59", is24Hours: true, isOpen: true },
  ]);

  const [services, setServices] = useState<ServiceOffering[]>([
    {
      id: "srv-01",
      name: "Deluxe Ocean Suite",
      category: "Room Type",
      priceModel: "Per Night",
      price: 250,
      available: true
    },
    {
      id: "srv-02",
      name: "Presidential Penthouse",
      category: "Room Type",
      priceModel: "Per Night",
      price: 750,
      available: true
    },
    {
      id: "srv-03",
      name: "5-Course Chef Tasting Dinner",
      category: "Menu Category",
      priceModel: "Per Guest",
      price: 120,
      available: true
    },
    {
      id: "srv-04",
      name: "Private Beachfront Cabana",
      category: "Event Venue",
      priceModel: "Per Half-Day",
      price: 300,
      available: true
    }
  ]);

  const [newServiceName, setNewServiceName] = useState("");
  const [newServiceCategory, setNewServiceCategory] = useState<ServiceOffering["category"]>("Room Type");
  const [newServicePrice, setNewServicePrice] = useState<number>(150);
  const [newServicePriceModel, setNewServicePriceModel] = useState("Per Night");

  const [phoneConfig, setPhoneConfig] = useState({
    provider: "Twilio SIP Trunking",
    connectedLine: "+234 1 888 4000",
    sipTrunkUri: "sip:grand-azure@gateway.voicedesk-cloud.net",
    fallbackNumber: "+1 (305) 555-0199",
    status: "Active & Synced"
  });

  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim()) return;

    const newItem: ServiceOffering = {
      id: `srv-${Date.now()}`,
      name: newServiceName.trim(),
      category: newServiceCategory,
      priceModel: newServicePriceModel,
      price: Number(newServicePrice) || 0,
      available: true
    };

    setServices([...services, newItem]);
    setNewServiceName("");
    setNewServicePrice(150);
  };

  const handleRemoveService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  const handleToggleService = (id: string) => {
    setServices(services.map(s => s.id === id ? { ...s, available: !s.available } : s));
  };

  const handleSubmitAllSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus("Workspace Settings Successfully Synchronized to Cloud Gateway!");
    setTimeout(() => {
      setSaveStatus(null);
    }, 5000);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Property Settings Console</h1>
          <p className="text-xs text-slate-500 mt-1">Configure property metadata, operating hours, inventory rates, and Twilio SIP line routing.</p>
        </div>

        <button
          onClick={handleSubmitAllSettings}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-500/20 flex items-center space-x-2 transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save & Sync Settings</span>
        </button>
      </div>

      {saveStatus && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center space-x-3 shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="font-bold text-sm">{saveStatus}</p>
            <p className="text-xs text-emerald-700">Property metadata updated across active telephony instances.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmitAllSettings} className="space-y-8">
        {/* SECTION 1 */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">1. Business Registration</h2>
              <p className="text-xs text-slate-500">Legal corporate details registered with regulatory authorities.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Legal Business Name
              </label>
              <input
                type="text"
                value={registration.legalName}
                onChange={(e) => setRegistration({ ...registration, legalName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-xs text-slate-900 font-semibold bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Corporate Registration ID / RC
              </label>
              <input
                type="text"
                value={registration.corporateId}
                onChange={(e) => setRegistration({ ...registration, corporateId: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-xs text-slate-900 font-semibold font-mono bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Corporate Contact Email
              </label>
              <input
                type="email"
                value={registration.contactEmail}
                onChange={(e) => setRegistration({ ...registration, contactEmail: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-1 focus:ring-indigo-600 text-xs text-slate-900 font-semibold bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>
          </div>
        </section>

        {/* SECTION 2 */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">2. Property Location & Profile</h2>
              <p className="text-xs text-slate-500">Public metadata spoken by the AI receptionist during caller greetings.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Brand Tagline & Experience Description
              </label>
              <input
                type="text"
                value={profile.tagline}
                onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Physical Street Address
                </label>
                <input
                  type="text"
                  value={profile.streetAddress}
                  onChange={(e) => setProfile({ ...profile, streetAddress: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  City
                </label>
                <input
                  type="text"
                  value={profile.city}
                  onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Country
                </label>
                <input
                  type="text"
                  value={profile.country}
                  onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">3. Operating Hours & Availability</h2>
              <p className="text-xs text-slate-500">Determines when AI handles concierge responses versus standard front desk routing.</p>
            </div>
          </div>

          <div className="space-y-3">
            {hours.map((item, index) => (
              <div
                key={item.day}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200 gap-4"
              >
                <div className="flex items-center space-x-4 min-w-[140px]">
                  <input
                    type="checkbox"
                    checked={item.isOpen}
                    onChange={(e) => {
                      const updated = [...hours];
                      updated[index].isOpen = e.target.checked;
                      setHours(updated);
                    }}
                    className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                  />
                  <span className="font-bold text-xs text-slate-800">{item.day}</span>
                </div>

                {item.isOpen ? (
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <label className="flex items-center space-x-2 text-xs text-slate-600">
                      <input
                        type="checkbox"
                        checked={item.is24Hours}
                        onChange={(e) => {
                          const updated = [...hours];
                          updated[index].is24Hours = e.target.checked;
                          setHours(updated);
                        }}
                        className="w-3.5 h-3.5 text-indigo-600 rounded border-slate-300"
                      />
                      <span>24 Hours Open</span>
                    </label>

                    {!item.is24Hours && (
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-slate-500">From:</span>
                        <input
                          type="time"
                          value={item.openTime}
                          onChange={(e) => {
                            const updated = [...hours];
                            updated[index].openTime = e.target.value;
                            setHours(updated);
                          }}
                          className="px-2 py-1 rounded-lg border border-slate-200 text-xs font-mono bg-white"
                        />
                        <span className="text-xs text-slate-500">To:</span>
                        <input
                          type="time"
                          value={item.closeTime}
                          onChange={(e) => {
                            const updated = [...hours];
                            updated[index].closeTime = e.target.value;
                            setHours(updated);
                          }}
                          className="px-2 py-1 rounded-lg border border-slate-200 text-xs font-mono bg-white"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-700">
                    Closed (AI Concierge Voicemail)
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4 */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">4. Services & Room Inventory Offerings</h2>
              <p className="text-xs text-slate-500">Add room types, dining categories, and pricing models for AI quote generation.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((srv) => (
              <div
                key={srv.id}
                className={`p-4 rounded-2xl border ${srv.available ? "border-slate-200 bg-slate-50" : "border-rose-200 bg-rose-50/50"} flex items-center justify-between transition-all`}
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-slate-900">{srv.name}</span>
                    <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                      {srv.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Price: <strong className="text-slate-900 font-mono">${srv.price} USD</strong> ({srv.priceModel})
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleToggleService(srv.id)}
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${srv.available ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`}
                  >
                    {srv.available ? "Active" : "Disabled"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRemoveService(srv.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 bg-slate-50/70 p-4 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold text-slate-800 flex items-center space-x-2">
              <Plus className="w-4 h-4 text-indigo-600" />
              <span>Add New Corporate Inventory Item</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Offer Name (e.g. Executive Ocean Suite)"
                value={newServiceName}
                onChange={(e) => setNewServiceName(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white"
              />

              <select
                value={newServiceCategory}
                onChange={(e) => setNewServiceCategory(e.target.value as any)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white"
              >
                <option value="Room Type">Room Type</option>
                <option value="Menu Category">Menu Category</option>
                <option value="Event Venue">Event Venue</option>
                <option value="Spa Service">Spa Service</option>
              </select>

              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 font-bold">$</span>
                <input
                  type="number"
                  value={newServicePrice}
                  onChange={(e) => setNewServicePrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white"
                />
              </div>

              <button
                type="button"
                onClick={handleAddService}
                className="py-2 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 flex items-center justify-center space-x-1 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Add Offering</span>
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 5 */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">5. Phone Line & Telephony Integration</h2>
              <p className="text-xs text-slate-500">Connected Twilio line or SIP Trunk identification routing code.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Connected Trunk Line</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                  {phoneConfig.status}
                </span>
              </div>
              <div>
                <p className="text-2xl font-black font-mono tracking-tight text-white">{phoneConfig.connectedLine}</p>
                <p className="text-xs text-slate-400 mt-1">{phoneConfig.provider}</p>
              </div>
              <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 truncate">
                SIP URI: {phoneConfig.sipTrunkUri}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Emergency Human Fallback Phone Number
                </label>
                <input
                  type="text"
                  value={phoneConfig.fallbackNumber}
                  onChange={(e) => setPhoneConfig({ ...phoneConfig, fallbackNumber: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 bg-slate-50 focus:bg-white focus:outline-none"
                  required
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-2">
                <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Calls arriving on <strong>{phoneConfig.connectedLine}</strong> answer instantly in cloud. If AI detects human escalation, call transfers to fallback number.
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-500/20 flex items-center space-x-3 transition-all"
          >
            <Save className="w-5 h-5" />
            <span>Save Workspace Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
