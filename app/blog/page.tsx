"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Clock, Sparkles } from "lucide-react";

const ARTICLES = [
  {
    slug: "how-voice-ai-is-eliminating-missed-hotel-bookings",
    title: "How Voice AI is Eliminating Missed Hotel & Restaurant Bookings",
    excerpt: "Discover how luxury boutique hotels recovered 35% in lost phone revenue by implementing 24/7 autonomous voice receptionists.",
    date: "Sep 2, 2026",
    readTime: "5 min read",
    category: "Hospitality Insights"
  },
  {
    slug: "multilingual-front-desk-agents",
    title: "Delighting International Guests with Multilingual Front Desk AI",
    excerpt: "Why language barrier during phone inquiries costs resorts millions in bookings, and how real-time translation bridges the gap.",
    date: "Aug 28, 2026",
    readTime: "4 min read",
    category: "Product & Tech"
  },
  {
    slug: "pms-integration-guide-for-ai-receptionists",
    title: "Integrating AI Receptionists with Oracle Opera & Cloudbeds PMS",
    excerpt: "Step-by-step technical overview of how Voice Desk AI synchronizes guest room inventory and reservations in real-time.",
    date: "Aug 15, 2026",
    readTime: "7 min read",
    category: "Engineering"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 space-y-12 sm:space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Blog &amp; Insights</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Latest News &amp; Hospitality AI Trends
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Industry reports, product updates, and strategies for automating phone reservations and guest operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {ARTICLES.map((article, idx) => (
            <article key={idx} className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-300 transition-all shadow-lg shadow-slate-200/50 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-indigo-600 font-bold">
                  <span>{article.category}</span>
                  <div className="flex items-center space-x-1 text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">{article.date}</span>
                <a href={`/blog/${article.slug}`} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
