import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, CalendarCheck2, Check, Clock3, Database, Globe2,
  Headphones, MailCheck, PhoneCall, Radio, ShieldCheck, Sparkles, Waves,
} from "lucide-react";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import MarketingNav from "@/components/marketing/MarketingNav";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Ringlya launch pricing and everything included with the autonomous AI receptionist.",
};

const included = [
  "One AI receptionist workspace",
  "One connected Ringlya phone line",
  "Business hours, services, policies, and knowledge",
  "Live calls, summaries, and transcripts",
  "Rule-based transfer to a staff phone",
  "Staff takeover from the Calls screen",
  "Queued call-summary emails",
];

const pricingFaq = [
  ["Why is the exact launch amount not shown yet?", "The product has not been assigned an approved currency, base subscription, included minutes, or overage rate. The page will display those figures as soon as they are added to the deployment environment."],
  ["How will usage be measured?", "The planned model is a workspace subscription with metered call minutes. Final billing rules and rounding still need approval before payments are enabled."],
  ["Are call-service costs included?", "That commercial decision has not been finalized. Voice, AI, phone, and destination-country costs can vary, so they must be defined in the approved launch price."],
  ["Will there be a free trial?", "No trial length or credit amount has been approved. Creating a workspace currently does not collect payment."],
  ["Do custom booking integrations cost extra?", "Integration work depends on the selected booking, calendar, PMS, or field-service provider. Ringlya will scope that work after the provider and workflow are known."],
];

function priceConfiguration() {
  const currency = process.env.PRICING_CURRENCY_SYMBOL?.trim();
  const monthly = process.env.PRICING_MONTHLY_AMOUNT?.trim();
  const includedMinutes = process.env.PRICING_INCLUDED_MINUTES?.trim();
  const overage = process.env.PRICING_OVERAGE_PER_MINUTE?.trim();
  return {
    ready: Boolean(currency && monthly),
    headline: currency && monthly ? `${currency}${monthly}` : "Opening soon",
    cadence: currency && monthly ? "per month" : "Founding access",
    usage: includedMinutes ? `${includedMinutes} call minutes included` : "Included minutes to be announced",
    overage: currency && overage ? `${currency}${overage} per additional minute` : "Additional-minute rate to be announced",
  };
}

export default function PricingPage() {
  const price = priceConfiguration();
  return (
    <main className="marketing-page pricing-page">
      <MarketingNav />

      <section className="pricing-hero">
        <div className="pricing-grid-pattern" aria-hidden="true" />
        <div className="pricing-glow glow-a" aria-hidden="true" />
        <div className="pricing-glow glow-b" aria-hidden="true" />
        <div className="pricing-hero-inner">
          <div className="pricing-hero-copy">
            <span className="landing-kicker dark"><Sparkles />Straightforward by design</span>
            <h1>One receptionist.<br /><em>Clear value.</em></h1>
            <p>Everything needed to answer, resolve, transfer, and remember your business calls—inside one focused workspace.</p>
            <div className="pricing-hero-points"><span><Check />No payment collected during setup</span><span><Check />Usage model shown before billing begins</span></div>
          </div>
          <div className="pricing-hero-graphic" aria-hidden="true">
            <div className="price-orbit price-orbit-one" /><div className="price-orbit price-orbit-two" />
            <div className="price-core"><Waves /><span>Every call</span><strong>handled</strong></div>
            <span className="price-float price-float-a"><PhoneCall />Answer</span>
            <span className="price-float price-float-b"><CalendarCheck2 />Complete</span>
            <span className="price-float price-float-c"><Headphones />Transfer</span>
            <span className="price-float price-float-d"><Database />Remember</span>
          </div>
        </div>
      </section>

      <section className="landing-section pricing-plan-section">
        <div className="pricing-plan-card">
          <div className="pricing-plan-main">
            <div className="plan-name-row"><span className="plan-logo"><Radio /></span><div><small>Ringlya launch plan</small><h2>Autonomous Receptionist</h2></div><span className="plan-pill">One simple plan</span></div>
            <p className="plan-description">AI owns the call from greeting to outcome, with a clear path for staff transfer and takeover.</p>
            <div className="plan-price"><strong>{price.headline}</strong><span>{price.cadence}</span></div>
            {!price.ready && <p className="pricing-pending"><Clock3 />Exact prices remain hidden until the currency and billing amounts are approved.</p>}
            <div className="usage-price-grid"><span><Waves /><small>Plan allowance</small><strong>{price.usage}</strong></span><span><PhoneCall /><small>Metered usage</small><strong>{price.overage}</strong></span></div>
            <Link href="/signup" className="landing-primary full">Create your workspace <ArrowUpRight /></Link>
            <small className="plan-footnote">Creating an account does not start a paid subscription.</small>
          </div>
          <div className="pricing-included"><p>Everything in the focused product</p><ul>{included.map(item => <li key={item}><span><Check /></span>{item}</li>)}</ul></div>
        </div>
      </section>

      <section className="landing-section price-model-section">
        <div className="landing-section-heading centered"><p className="landing-overline">How pricing will work</p><h2>A platform for the receptionist.<br />Usage for the calls.</h2><p>The planned commercial model stays easy to understand while accounting for real voice-provider usage.</p></div>
        <div className="price-model-flow">
          <article><span className="model-number">01</span><span className="model-icon"><Radio /></span><h3>Workspace subscription</h3><p>The receptionist, dashboard, business knowledge, line connection, and server workflows.</p></article>
          <span className="model-plus">+</span>
          <article><span className="model-number">02</span><span className="model-icon coral"><Waves /></span><h3>Call usage</h3><p>Metered minutes reflecting the voice, model, carrier, and phone destination used during calls.</p></article>
          <span className="model-equals">=</span>
          <article className="model-result"><span className="model-number">03</span><span className="model-icon mint"><MailCheck /></span><h3>One clear bill</h3><p>The subscription and measured usage presented together when billing is implemented.</p></article>
        </div>
      </section>

      <section className="landing-section value-section">
        <div className="value-panel">
          <div className="value-copy"><p className="landing-overline light">What shapes your quote</p><h2>Price follows the way your phone actually works.</h2><p>These details affect provider cost and integration effort. Choosing them first prevents a made-up plan from becoming a surprise later.</p></div>
          <div className="value-grid">
            <article><Globe2 /><span><strong>Calling countries</strong><small>Number availability and carrier rates</small></span></article>
            <article><Waves /><span><strong>Voice and AI model</strong><small>The voice experience selected for your business</small></span></article>
            <article><PhoneCall /><span><strong>Expected minutes</strong><small>Normal and peak monthly call volume</small></span></article>
            <article><CalendarCheck2 /><span><strong>Connected actions</strong><small>Booking, calendar, PMS, or service tools</small></span></article>
          </div>
        </div>
      </section>

      <section className="landing-section comparison-section">
        <div className="landing-section-heading split-heading"><div><p className="landing-overline">Included versus configured</p><h2>See exactly where<br />each capability stands.</h2></div><p>The core call system is built. Provider credentials and business-specific integrations are connected during launch setup.</p></div>
        <div className="comparison-table" role="table" aria-label="Ringlya capability availability">
          <div className="comparison-head" role="row"><span role="columnheader">Capability</span><span role="columnheader">Core plan</span><span role="columnheader">Launch setup</span></div>
          {[
            ["AI receptionist and greeting", "Included", "Choose a Ringlya voice"],
            ["Business knowledge", "Included", "Add approved facts"],
            ["Call summaries and transcripts", "Included", "Configured automatically"],
            ["Staff phone transfer and takeover", "Included", "Add staff number and hours"],
            ["Email account and call notifications", "Included", "Add notification email"],
            ["Confirmed booking or calendar actions", "Integration", "Choose operating system"],
            ["Call recording", "Optional", "Approve consent and retention"],
            ["Subscription collection", "Planned", "Approve prices and Stripe setup"],
          ].map(([capability,status,setup]) => <div className="comparison-row" role="row" key={capability}><span role="cell">{capability}</span><span role="cell" data-label="Core plan"><i className={`comparison-status status-${status.toLowerCase()}`}>{status === "Included" && <Check />}{status}</i></span><span role="cell" data-label="Launch setup">{setup}</span></div>)}
        </div>
      </section>

      <section className="landing-section pricing-faq-section">
        <div className="landing-section-heading centered"><p className="landing-overline">Pricing questions</p><h2>Transparent before<br />the first charge.</h2></div>
        <div className="faq-grid pricing-faq-grid">{pricingFaq.map(([question,answer], index) => <details key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2,"0")}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="pricing-final-cta">
        <div><p className="landing-overline light">Get ready for launch</p><h2>Build the receptionist now.<br />Approve the price before billing.</h2></div>
        <Link href="/signup" className="landing-primary pale">Create your workspace <ArrowRight /></Link>
      </section>

      <MarketingFooter />
    </main>
  );
}
