import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  FileText,
  Headphones,
  MessageSquareText,
  PhoneCall,
  PlugZap,
  Radio,
  Send,
  Sparkles,
  Workflow,
} from "lucide-react";
import BookDemoForm from "@/components/marketing/BookDemoForm";
import InteractivePhoneCallWidget from "@/components/marketing/InteractivePhoneCallWidget";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import MarketingNav from "@/components/marketing/MarketingNav";

const activities = [
  { icon: Send, title: "Starting an outbound call", detail: "Following up with a new enquiry while interest is high." },
  { icon: PhoneCall, title: "Answering an inbound call", detail: "Greeting the caller and identifying what they need." },
  { icon: FileText, title: "Writing the call summary", detail: "Turning a four-minute conversation into a clear next step." },
  { icon: Sparkles, title: "Adapting to the caller", detail: "A frustrated tone was detected, so Sarah slowed down." },
];

const features = [
  { icon: Send, title: "Outbound campaigns", text: "Follow up with leads, confirm appointments, and re-engage customers without adding a call queue." },
  { icon: FileText, title: "Call logs & transcripts", text: "Every conversation is recorded as a searchable timeline with captions, notes, and a concise outcome." },
  { icon: PhoneCall, title: "Built-in telephony", text: "Provision numbers, route calls, and transfer to a person without stitching together a separate phone system." },
  { icon: PlugZap, title: "Integrations", text: "Connect your CRM, booking tools, help desk, or custom workflows so Sarah acts with the right context." },
  { icon: BarChart3, title: "Analytics dashboard", text: "Track call volume, outcomes, response times, and the questions customers ask most often." },
  { icon: MessageSquareText, title: "SMS conversations", text: "Continue the call with confirmations, reminders, and useful follow-ups in the channel customers prefer." },
];

const steps = [
  ["01", "Learn your business", "Share your services, hours, policies, call flows, and the details that make an answer useful."],
  ["02", "Build and test", "We shape Sarah around real scenarios, then test edge cases before a customer ever hears her voice."],
  ["03", "Go live", "Connect your number, choose your transfer rules, and let Sarah begin answering calls."],
  ["04", "Improve every week", "Review summaries and unresolved questions, then refine Sarah with evidence from real conversations."],
];

const faqs = [
  ["Can Sarah use our existing phone number?", "Yes. Your current number can be forwarded to Ringlya, or you can provision a dedicated number and route calls according to your operating hours."],
  ["What happens when Sarah does not know an answer?", "She does not guess. Sarah explains that the detail is unavailable, captures the request, and follows the transfer or follow-up rule you approved."],
  ["Can a team member take over a live call?", "Yes. Sarah can transfer the caller to a person when the request matches your escalation rules or when the caller asks for a human."],
  ["Does the website demo use real AI?", "Yes. The live demo connects to Sarah through Vapi for real-time voice, transcription, and conversation."],
  ["How quickly can we launch?", "A focused first call flow can be configured quickly. Timing depends on your knowledge base, integrations, phone setup, and testing requirements."],
];

export default function HomePage() {
  return (
    <main className="marketing-page sarah-landing">
      <MarketingNav />

      <section className="sarah-hero">
        <div className="sarah-hero-glow glow-one" aria-hidden="true" />
        <div className="sarah-hero-glow glow-two" aria-hidden="true" />
        <div className="sarah-hero-grid" aria-hidden="true" />
        <div className="sarah-hero-inner">
          <div className="sarah-hero-copy">
            <div className="sarah-kicker"><span /> Meet Sarah · AI receptionist</div>
            <h1><span>Never </span><span>miss a <em>call.</em></span></h1>
            <p>Sarah answers every call with a natural voice, qualifies each enquiry, and hands off to your team at exactly the right moment—24/7.</p>
            <div className="sarah-hero-actions">
              <Link href="/login" className="sarah-primary-cta">Sign In <ArrowUpRight /></Link>
              <a href="#sarah-phone" className="sarah-text-cta"><span><Radio /></span>Try the live call</a>
            </div>
            <div className="sarah-proof-row">
              <span><Check /> Answers 24/7</span>
              <span><Check /> Natural conversation</span>
              <span><Check /> Human handoff</span>
            </div>
          </div>
          <div id="sarah-phone" className="sarah-hero-phone">
            <InteractivePhoneCallWidget />
          </div>
        </div>
      </section>

      <section className="human-performance-section" aria-labelledby="performance-heading">
        <div className="section-heading split-heading-new">
          <div><p className="section-eyebrow">Human performance</p><h2 id="performance-heading">She keeps the conversation moving.</h2></div>
          <p>Sarah listens, acts, records, and adjusts throughout the call—giving every customer a responsive experience and every team a useful outcome.</p>
        </div>
        <div className="performance-stage">
          <div className="performance-orb" aria-hidden="true"><span><Image src="/assets/ringlya-logo-black.png" width={66} height={66} alt="" /></span><i /><i /></div>
          <div className="activity-feed">
            {activities.map(({ icon: Icon, title, detail }, index) => (
              <article key={title} style={{ "--feed-index": index } as React.CSSProperties}>
                <span><Icon /></span><div><strong>{title}</strong><p>{detail}</p></div><small>Live</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="sarah-section features-new-section">
        <div className="section-heading centered-heading"><p className="section-eyebrow">One complete voice desk</p><h2>Everything Sarah needs to finish the call.</h2><p>One connected system for conversations, actions, follow-up, and the visibility your team needs.</p></div>
        <div className="features-new-grid">
          {features.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className={`feature-new-card feature-tone-${index + 1}`}>
              <span><Icon /></span><small>0{index + 1}</small><h3>{title}</h3><p>{text}</p><a href="#book-demo">Explore with Sarah <ArrowRight /></a>
            </article>
          ))}
        </div>
      </section>

      <section id="team" className="sarah-section team-section">
        <div className="section-heading split-heading-new"><div><p className="section-eyebrow">Meet your team</p><h2>Digital teammates with a human touch.</h2></div><p>Start with Sarah at your front desk, then expand into focused agents for follow-up and operations.</p></div>
        <div className="agent-card-grid">
          <article className="agent-card agent-card-sarah">
            <div className="agent-image"><Image src="/assets/avatar-sarah-nigerian.png" alt="Sarah, AI receptionist" fill sizes="(max-width: 760px) 92vw, 420px" /></div>
            <div className="agent-card-copy"><span>Front desk</span><h3>Sarah</h3><p>Answers inbound calls, handles everyday questions, captures requests, and makes warm transfers.</p><a href="#sarah-phone">Talk to Sarah <ArrowUpRight /></a></div>
          </article>
          <article className="agent-card agent-card-abstract agent-card-marcus"><div className="agent-monogram">M</div><div className="agent-card-copy"><span>Outbound</span><h3>Marcus</h3><p>Follows up with leads, confirms appointments, and keeps outbound campaigns moving.</p><a href="#book-demo">Join the waitlist <ArrowUpRight /></a></div></article>
          <article className="agent-card agent-card-abstract agent-card-lina"><div className="agent-monogram">L</div><div className="agent-card-copy"><span>Operations</span><h3>Lina</h3><p>Turns repeatable internal requests into reliable workflows your team can trust.</p><a href="#book-demo">Join the waitlist <ArrowUpRight /></a></div></article>
        </div>
      </section>

      <section id="how" className="sarah-section process-new-section">
        <div className="section-heading centered-heading"><p className="section-eyebrow">How we work with you</p><h2>From first conversation to first call.</h2></div>
        <div className="process-new-grid">
          {steps.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="sarah-section faq-new-section">
        <div className="section-heading split-heading-new"><div><p className="section-eyebrow">Frequently asked</p><h2>Clear answers before Sarah picks up.</h2></div><p>The first version stays focused: one excellent receptionist, a clear knowledge base, and human help whenever the call needs it.</p></div>
        <div className="faq-new-list">
          {faqs.map(([question, answer], index) => <details key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}
        </div>
      </section>

      <section id="book-demo" className="book-demo-section">
        <div className="book-demo-copy"><p className="section-eyebrow light">Book a demo</p><h2>Give Sarah your next call.</h2><p>Tell us what your team handles today. We’ll show you how Sarah could answer, act, and hand off inside your exact workflow.</p><div className="book-demo-points"><span><Headphones /> Designed around your real calls</span><span><Workflow /> Connected to the tools you use</span><span><Check /> Tested before going live</span></div></div>
        <BookDemoForm />
      </section>

      <MarketingFooter />
    </main>
  );
}
