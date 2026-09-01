"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CompanyPage() {
  const jobs = [
    { title: "Senior Voice AI Engineer", dept: "Engineering", location: "Remote / Hybrid" },
    { title: "Hospitality Account Director", dept: "Sales", location: "New York / Remote" },
    { title: "PMS Integration Specialist", dept: "Customer Engineering", location: "London / Remote" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Hero */}
      <section className="py-20 text-center max-w-4xl mx-auto px-4 space-y-6">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200">
          Company & Careers
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Building the Operating System for Voice AI in Hospitality
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Voice Desk AI is a global team of engineers, hospitality veterans, and AI researchers headquartered across SF, London, and remote locations.
        </p>
      </section>

      {/* Careers Open Positions */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">Open Career Opportunities</h2>
            <p className="text-slate-600 text-sm mt-2">Help us shape the future of voice AI in luxury hospitality.</p>
          </div>

          <div className="space-y-4">
            {jobs.map((job, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-500 font-semibold mt-1">
                    <span>{job.dept}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                  </div>
                </div>

                <a
                  href="/contact"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md"
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
