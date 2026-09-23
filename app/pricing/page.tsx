"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CalendarCheck2,
  Check,
  Clock3,
  Crown,
  Database,
  Globe2,
  Headphones,
  MailCheck,
  MessageSquare,
  Mic,
  Phone,
  PhoneCall,
  Radio,
  ShieldCheck,
  Sparkles,
  Waves,
  Zap,
} from "lucide-react";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import MarketingNav from "@/components/marketing/MarketingNav";
import CurrencySelector from "@/components/billing/CurrencySelector";
import { formatCurrency, CurrencyCode } from "@/lib/currency";

const includedFeatures = [
  "One AI receptionist workspace",
  "One connected Ringlya phone line",
  "Business hours, services, policies, and knowledge",
  "Live calls, summaries, and transcripts",
  "Rule-based transfer to a staff phone",
  "Staff takeover from the Calls screen",
  "Queued call-summary emails",
];

const pricingFaq = [
  ["How does the 30-day free trial work?", "You get 30 days and 100 free call minutes with 1 connected phone line and workspace. No credit card is required to create your account and test."],
  ["What happens when I exceed my included plan minutes?", "Overage is billed metered per minute based on your tier ($0.36/min on Starter, $0.19/min on Grow, $0.12/min on Scale). Upgrading your tier gives you 80% lower overage rates."],
  ["Can I buy extra phone numbers or workspace locations?", "Yes! Extra phone numbers are $15/mo per line. Extra multi-location workspaces are $35/mo per location."],
  ["What are Power Add-ons?", "Power Add-ons enhance your AI receptionist with features like WhatsApp Summaries ($25/mo), Google/Calendly Calendar Booking ($15/mo), Human Transfer + Whisper Summaries ($20/mo), and Custom Voice Cloning ($49 setup + $19/mo)."],
  ["Do you offer Agency / Reseller options?", "Yes! Agencies can buy the Grow plan at $349/mo base and resell to clients at $149/mo per client workspace, paying just $49/mo per managed client location."],
];

export default function PricingPage() {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  return (
    <main className="marketing-page pricing-page">
      <MarketingNav />

      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="pricing-grid-pattern" aria-hidden="true" />
        <div className="pricing-glow glow-a" aria-hidden="true" />
        <div className="pricing-glow glow-b" aria-hidden="true" />
        <div className="pricing-hero-inner">
          <div className="pricing-hero-copy">
            <span className="landing-kicker dark">
              <Sparkles className="size-4 text-amber-500" /> Transparent Pricing &amp; High-ROI Plans
            </span>
            <h1>
              Simple plans.<br />
              <em>Massive returns.</em>
            </h1>
            <p>
              Cover your phone costs, eliminate missed calls, and scale multi-location locations seamlessly.
            </p>

            <div className="mt-6">
              <CurrencySelector value={currency} onChange={setCurrency} />
            </div>

            <div className="pricing-hero-points mt-6">
              <span><Check /> 30-Day Free Trial (100 Mins Included)</span>
              <span><Check /> No payment collected during setup</span>
            </div>
          </div>

          <div className="pricing-hero-graphic" aria-hidden="true">
            <div className="price-orbit price-orbit-one" />
            <div className="price-orbit price-orbit-two" />
            <div className="price-core">
              <Waves />
              <span>Every call</span>
              <strong>handled</strong>
            </div>
            <span className="price-float price-float-a"><PhoneCall />Answer</span>
            <span className="price-float price-float-b"><CalendarCheck2 />Complete</span>
            <span className="price-float price-float-c"><Headphones />Transfer</span>
            <span className="price-float price-float-d"><Database />Remember</span>
          </div>
        </div>
      </section>

      {/* Plans Tier Grid */}
      <section className="landing-section pricing-plan-section">
        <div className="grid gap-6 lg:grid-cols-4 max-w-7xl mx-auto">
          {/* Trial */}
          <div className="rounded-3xl border border-gray-300 bg-white p-6 space-y-5 shadow-sm">
            <div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-[10px] font-bold text-gray-700 uppercase">
                30-Day Free Trial
              </span>
              <h3 className="font-display text-3xl font-bold mt-2 text-gray-900">Free</h3>
              <p className="text-xs text-gray-600 mt-1">Test drive your bot for 30 days without risk.</p>
            </div>

            <div className="rounded-2xl bg-gray-50 p-3 text-xs space-y-1">
              <p className="font-bold text-gray-900">100 Mins Included</p>
              <p className="text-gray-600">1 Number · 1 Workspace</p>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-700">
              <li className="flex items-center gap-2"><Check className="size-4 text-emerald-600" /> 1 AI Receptionist Line</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-emerald-600" /> Daytime Greeting Rules</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-emerald-600" /> Transcripts &amp; Summaries</li>
            </ul>

            <Link href="/signup" className="landing-primary full text-xs">
              Start 30-Day Free Trial <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Starter */}
          <div className="rounded-3xl border border-gray-300 bg-white p-6 space-y-5 shadow-sm">
            <div>
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold text-indigo-800 uppercase">
                Starter Tier
              </span>
              <h3 className="font-display text-3xl font-bold mt-2 text-gray-900">
                {formatCurrency(99, currency)} <span className="text-xs font-normal text-gray-500">/mo</span>
              </h3>
              <p className="text-xs text-gray-600 mt-1">For small service teams handling essential phone traffic.</p>
            </div>

            <div className="rounded-2xl bg-indigo-50 p-3 text-xs space-y-1">
              <p className="font-bold text-indigo-950">250 Mins Included</p>
              <p className="text-indigo-900/80">Overage: {formatCurrency(0.36, currency)} / min</p>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-700">
              <li className="flex items-center gap-2"><Check className="size-4 text-indigo-600" /> 250 Included Minutes</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-indigo-600" /> Standard Call Transfers</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-indigo-600" /> Business Facts Grounding</li>
            </ul>

            <Link href="/signup" className="landing-primary full text-xs">
              Get Started <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Grow - MOST POPULAR */}
          <div className="relative rounded-3xl border-2 border-amber-500 bg-gradient-to-b from-amber-50/60 to-white p-6 space-y-5 shadow-xl">
            <span className="absolute -top-3.5 right-6 rounded-full bg-amber-500 text-slate-950 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-sm flex items-center gap-1">
              <Crown className="size-3" /> YOUR MONEY MAKER
            </span>

            <div>
              <span className="rounded-full bg-amber-200/80 px-3 py-1 text-[10px] font-extrabold text-amber-950 uppercase">
                Grow (Most Popular)
              </span>
              <h3 className="font-display text-3xl font-bold mt-2 text-gray-900">
                {formatCurrency(349, currency)} <span className="text-xs font-normal text-gray-500">/mo</span>
              </h3>
              <p className="text-xs text-gray-700 mt-1">Maximum ROI for busy service businesses and multi-call teams.</p>
            </div>

            <div className="rounded-2xl bg-amber-100/70 border border-amber-300 p-3 text-xs space-y-1">
              <p className="font-bold text-amber-950">1,000 Mins Included</p>
              <p className="text-amber-950/80">Overage: {formatCurrency(0.19, currency)} / min (80% Savings)</p>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-900 font-medium">
              <li className="flex items-center gap-2"><Check className="size-4 text-amber-600 font-bold" /> 1,000 Call Minutes</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-amber-600 font-bold" /> After-Hours Night Mode</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-amber-600 font-bold" /> Self-Learning KB Inbox</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-amber-600 font-bold" /> Priority $199 Setup Waived</li>
            </ul>

            <Link href="/signup" className="landing-primary full text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold">
              Start Grow Plan <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Scale & Agency */}
          <div className="rounded-3xl border border-purple-300 bg-white p-6 space-y-5 shadow-sm">
            <div>
              <span className="rounded-full bg-purple-100 px-3 py-1 text-[10px] font-bold text-purple-800 uppercase">
                Scale &amp; Agency
              </span>
              <h3 className="font-display text-3xl font-bold mt-2 text-gray-900">
                {formatCurrency(799, currency)} <span className="text-xs font-normal text-gray-500">/mo</span>
              </h3>
              <p className="text-xs text-gray-600 mt-1">Custom setup, reseller dashboard, and high-volume limits.</p>
            </div>

            <div className="rounded-2xl bg-purple-50 p-3 text-xs space-y-1">
              <p className="font-bold text-purple-950">2,500+ Mins Included</p>
              <p className="text-purple-900/80">+$49/mo per client location</p>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-700">
              <li className="flex items-center gap-2"><Check className="size-4 text-purple-600" /> Agency Reseller Dashboard</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-purple-600" /> Custom Voice Clone Option</li>
              <li className="flex items-center gap-2"><Check className="size-4 text-purple-600" /> Dedicated Prompt Engineer</li>
            </ul>

            <Link href="/signup" className="landing-primary full text-xs">
              Contact Sales <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Power Add-ons & Upsells Breakdown */}
      <section className="landing-section value-section">
        <div className="value-panel">
          <div className="value-copy">
            <p className="landing-overline light">High-Value Power Add-ons</p>
            <h2>Customize your bot.<br />Boost workspace profit.</h2>
            <p>Add multi-location numbers, WhatsApp automated summaries, and custom voice cloning as your business grows.</p>
          </div>

          <div className="value-grid">
            <article>
              <Phone />
              <span>
                <strong>Extra Phone Lines ({formatCurrency(15, currency)}/mo)</strong>
                <small>Every multi-location business buys 2-3 extra lines.</small>
              </span>
            </article>

            <article>
              <Building2 />
              <span>
                <strong>Extra Workspaces ({formatCurrency(35, currency)}/mo)</strong>
                <small>Manage multi-branch locations effortlessly.</small>
              </span>
            </article>

            <article>
              <MessageSquare />
              <span>
                <strong>WhatsApp Integration ({formatCurrency(25, currency)}/mo)</strong>
                <small>Send instant WhatsApp summaries to callers.</small>
              </span>
            </article>

            <article>
              <Calendar />
              <span>
                <strong>Calendar Booking ({formatCurrency(15, currency)}/mo)</strong>
                <small>Direct Google/Calendly appointment scheduling.</small>
              </span>
            </article>

            <article>
              <Mic />
              <span>
                <strong>Voice Cloning ({formatCurrency(49, currency)} setup + {formatCurrency(19, currency)}/mo)</strong>
                <small>Clone your own business voice for calls.</small>
              </span>
            </article>

            <article>
              <Zap />
              <span>
                <strong>Human Transfer + Whisper ({formatCurrency(20, currency)}/mo)</strong>
                <small>Spoken AI summary whispered to staff before transfer.</small>
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="landing-section pricing-faq-section">
        <div className="landing-section-heading centered">
          <p className="landing-overline">Pricing questions</p>
          <h2>Transparent before<br />the first charge.</h2>
        </div>
        <div className="faq-grid pricing-faq-grid">
          {pricingFaq.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {question}
                <i>+</i>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <MarketingFooter />
    </main>
  );
}
