import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BellRing, BookOpenText, Building2, CalendarCheck2, Check,
  ChevronRight, Clock3, Database, Headphones, Hotel, KeyRound, MailCheck, MapPin,
  PhoneCall, PhoneForwarded, Radio, Scissors, ShieldCheck, Sparkles, Stethoscope,
  UtensilsCrossed, Waves, Wrench, Zap,
} from "lucide-react";
import MarketingFooter from "@/components/marketing/MarketingFooter";
import MarketingNav from "@/components/marketing/MarketingNav";

const callMoments = [
  ["01", "Answer", "Ringlya picks up immediately with your greeting and voice."],
  ["02", "Understand", "It listens, asks one clear question at a time, and finds the caller’s intent."],
  ["03", "Complete", "It answers from your facts, records the request, or uses a connected system."],
  ["04", "Close", "It saves the outcome and brings in staff only when the call truly needs them."],
];

const industries = [
  { icon: Hotel, name: "Hotels", text: "Guest questions, stay requests, directions, policies, and front-desk transfer." },
  { icon: UtensilsCrossed, name: "Restaurants", text: "Table requests, opening hours, menus, location details, and urgent handoff." },
  { icon: Building2, name: "Property teams", text: "Viewing requests, tenant questions, availability enquiries, and call records." },
  { icon: Stethoscope, name: "Clinics", text: "General information, appointment requests, preparation details, and escalation." },
  { icon: Scissors, name: "Salons", text: "Service questions, booking requests, prices, policies, and staff transfers." },
  { icon: Wrench, name: "Local services", text: "Job details, service areas, availability requests, and urgent call routing." },
];

const frequentlyAsked = [
  ["Does a staff member need to accept every call?", "No. Ringlya answers first and remains on the call. Staff join only after an approved transfer or when someone clicks takeover."],
  ["What happens when Ringlya does not know an answer?", "It says the information is unavailable, keeps helping with what it knows, and records or transfers the request according to your rules."],
  ["Can it confirm a booking?", "Yes when an approved booking or calendar system is connected. Without one, it captures the exact request and never invents availability or confirmation."],
  ["Can my team take over a live conversation?", "Yes. The current workflow transfers the active Vapi call to the staff phone saved in the workspace."],
  ["Are calls recorded?", "Recording starts off. You can enable it after setting the disclosure, consent, and retention approach required in your markets."],
];

export default function HomePage() {
  return (
    <main className="marketing-page">
      <MarketingNav />

      <section className="landing-hero">
        <div className="hero-aurora hero-aurora-one" aria-hidden="true" />
        <div className="hero-aurora hero-aurora-two" aria-hidden="true" />
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="landing-hero-inner">
          <div className="landing-hero-copy">
            <div className="landing-kicker reveal-one"><span className="live-dot" /> Your AI front desk is ready</div>
            <h1 className="hero-title" aria-label="The voice that keeps your business moving.">
              <span className="hero-title-line" aria-hidden="true"><span>The voice</span></span>
              <span className="hero-title-line" aria-hidden="true"><span>that keeps</span></span>
              <span className="hero-title-line" aria-hidden="true"><span>your business</span></span>
              <span className="hero-title-line" aria-hidden="true"><span><em className="hero-title-accent">moving.</em></span></span>
            </h1>
            <p className="landing-hero-text reveal-three">Ringlya answers every call with context, completes routine requests, and knows exactly when a human should step in.</p>
            <div className="landing-hero-actions reveal-four">
              <Link href="/signup" className="landing-primary">Build your receptionist <ArrowUpRight aria-hidden="true" /></Link>
              <a href="#live-demo" className="landing-secondary"><span className="play-dot"><Radio aria-hidden="true" /></span>See a call unfold</a>
            </div>
            <div className="hero-proof reveal-four">
              <span><Check aria-hidden="true" />AI answers first</span>
              <span><Check aria-hidden="true" />No waiting queue</span>
              <span><Check aria-hidden="true" />Staff takeover</span>
            </div>
          </div>

          <div className="hero-visual reveal-three" aria-label="Illustration of Ringlya handling a business call">
            <div className="hero-image-shell">
              <Image src="/assets/ringlya-hero.png" fill priority sizes="(max-width: 1024px) 100vw, 54vw" alt="Glowing voice orb connecting calls to business actions" />
              <div className="hero-image-shade" />
            </div>
            <div className="hero-call-card float-slow">
              <div className="caller-avatar"><PhoneCall aria-hidden="true" /></div>
              <div><span>Incoming call</span><strong>Ringlya answered</strong></div>
              <div className="hero-wave" aria-hidden="true">{[1,2,3,4,5,6,7].map(item => <i key={item} />)}</div>
            </div>
            <div className="hero-outcome-card float-reverse">
              <span><CalendarCheck2 aria-hidden="true" /></span>
              <div><small>Outcome saved</small><strong>Table request · Friday</strong></div>
              <Check aria-hidden="true" />
            </div>
            <div className="hero-takeover-chip float-fast"><Headphones aria-hidden="true" /><span><small>Team control</small>Take over anytime</span></div>
            <div className="orbit orbit-one" aria-hidden="true"><i /></div>
            <div className="orbit orbit-two" aria-hidden="true"><i /></div>
          </div>
        </div>
        <div className="hero-scroll-cue"><span />Scroll to follow the call</div>
      </section>

      <section className="outcome-ticker" aria-label="Ringlya capabilities">
        <div className="ticker-track">
          {["Answers every call", "Understands intent", "Uses approved facts", "Captures requests", "Transfers when needed", "Saves every outcome", "Answers every call", "Understands intent", "Uses approved facts", "Captures requests", "Transfers when needed", "Saves every outcome"].map((item, index) => <span key={`${item}-${index}`}><Sparkles aria-hidden="true" />{item}</span>)}
        </div>
      </section>

      <section className="landing-section intro-section">
        <div className="landing-section-heading centered">
          <p className="landing-overline">More than a voice bot</p>
          <h2>A calm, capable front desk<br />inside every phone call.</h2>
          <p>Callers get a natural conversation. Your business gets structured outcomes, clear control, and fewer interruptions.</p>
        </div>
        <div className="intro-orbit" aria-hidden="true">
          <div className="intro-orbit-ring intro-ring-one" />
          <div className="intro-orbit-ring intro-ring-two" />
          <div className="intro-core"><Image src="/assets/ringlya-logo.png" width={92} height={92} alt="" /></div>
          <span className="orbit-label orbit-label-one"><BookOpenText />Business facts</span>
          <span className="orbit-label orbit-label-two"><PhoneCall />Live caller</span>
          <span className="orbit-label orbit-label-three"><CalendarCheck2 />Action</span>
          <span className="orbit-label orbit-label-four"><Headphones />Human handoff</span>
        </div>
      </section>

      <section id="how" className="landing-section call-journey-section">
        <div className="landing-section-heading split-heading">
          <div><p className="landing-overline">The call journey</p><h2>From first ring to<br />finished outcome.</h2></div>
          <p>One continuous conversation, managed by AI. No routing maze, no staff queue, and no vague note waiting to be deciphered later.</p>
        </div>
        <div className="call-moment-grid">
          {callMoments.map(([number, title, text], index) => (
            <article className="call-moment-card" key={title}>
              <div className="moment-top"><span>{number}</span>{index < callMoments.length - 1 && <ArrowRight aria-hidden="true" />}</div>
              <div className={`moment-graphic moment-graphic-${index + 1}`} aria-hidden="true">
                {index === 0 && <><PhoneCall /><i /><i /><i /></>}
                {index === 1 && <><Waves /><span className="mini-wave">{[1,2,3,4,5].map(bar => <i key={bar} />)}</span></>}
                {index === 2 && <><CalendarCheck2 /><span><Check /></span></>}
                {index === 3 && <><Database /><span className="route-line" /><Headphones /></>}
              </div>
              <h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="live-demo" className="landing-section live-demo-section">
        <div className="demo-copy">
          <p className="landing-overline light">A call in motion</p>
          <h2>It sounds simple.<br />Behind the scenes,<br /><em>everything connects.</em></h2>
          <p>Ringlya combines the caller’s intent with your approved information, then chooses the safest useful action.</p>
          <div className="demo-facts">
            <span><ShieldCheck aria-hidden="true" /><strong>Grounded</strong><small>Only your approved facts</small></span>
            <span><Zap aria-hidden="true" /><strong>Action-ready</strong><small>Tools run during the call</small></span>
            <span><Headphones aria-hidden="true" /><strong>Human-aware</strong><small>Transfer rules stay clear</small></span>
          </div>
        </div>
        <div className="demo-console">
          <div className="console-top"><div><span className="live-dot" /><strong>Live conversation</strong></div><small>02:14</small></div>
          <div className="console-caller"><span className="caller-avatar coral"><PhoneCall /></span><div><strong>Incoming caller</strong><small>Restaurant booking request</small></div><span className="console-listening">Listening</span></div>
          <div className="conversation-lines">
            <div className="speech caller"><small>Caller</small><p>Do you have a table for four this Friday around seven?</p></div>
            <div className="speech ai"><small>Ringlya</small><p>I can help with that. May I have your name and the best number for the request?</p><div className="speaking-wave" aria-label="AI speaking">{[1,2,3,4,5,6,7,8,9,10,11,12].map(bar => <i key={bar} />)}</div></div>
          </div>
          <div className="console-action"><span><CalendarCheck2 /></span><div><small>Action detected</small><strong>Capture booking request</strong></div><span className="action-progress"><i /></span></div>
          <div className="console-footer"><span><Clock3 />AI remains on call</span><span><Headphones />Take over on my phone</span></div>
        </div>
      </section>

      <section id="features" className="landing-section features-section">
        <div className="landing-section-heading split-heading">
          <div><p className="landing-overline">One focused product</p><h2>Everything a great<br />first answer needs.</h2></div>
          <p>Ringlya keeps the control surface small while the voice experience handles the complexity.</p>
        </div>
        <div className="feature-bento">
          <article className="feature-card feature-card-wide knowledge-card">
            <div><span className="feature-icon"><BookOpenText /></span><p className="card-kicker">Business knowledge</p><h3>Your facts become its confidence.</h3><p>Add services, prices, hours, policies, and short answers. Ringlya uses the published version on every call.</p></div>
            <div className="knowledge-stack" aria-hidden="true"><span>Opening hours<i>Published</i></span><span>Services & prices<i>Published</i></span><span>Cancellation policy<i>Published</i></span><span>Parking directions<i>Draft</i></span></div>
          </article>
          <article className="feature-card voice-card">
            <span className="feature-icon apricot"><Waves /></span><p className="card-kicker">Natural conversation</p><h3>One question at a time.</h3><div className="big-wave" aria-hidden="true">{Array.from({length:22},(_,i) => <i key={i} />)}</div>
          </article>
          <article className="feature-card transfer-card">
            <span className="feature-icon mint"><PhoneForwarded /></span><p className="card-kicker">Smart handoff</p><h3>Human help at the right moment.</h3><div className="handoff-route" aria-hidden="true"><span><Sparkles /></span><i /><span><Headphones /></span></div>
          </article>
          <article className="feature-card feature-card-wide outcome-card">
            <div className="outcome-copy"><span className="feature-icon"><MailCheck /></span><p className="card-kicker">Clear outcomes</p><h3>Know what happened without replaying the call.</h3><p>See the caller, timing, status, summary, and transcript together. Receive a call summary by email when notifications are enabled.</p></div>
            <div className="outcome-ticket" aria-hidden="true"><div><span className="success-ring"><Check /></span><p>Call completed</p></div><strong>Viewing request captured</strong><small>Caller details confirmed · Summary saved</small><span className="ticket-rule" /><p className="ticket-meta"><Clock3 /> 3m 42s <span>•</span> Just now</p></div>
          </article>
          <article className="feature-card control-card">
            <span className="feature-icon coral"><Headphones /></span><p className="card-kicker">Live control</p><h3>Your team can step in anytime.</h3><div className="takeover-demo"><span className="live-dot" />Caller on line<button type="button" tabIndex={-1}>Take over</button></div>
          </article>
          <article className="feature-card secure-card">
            <span className="feature-icon dark"><ShieldCheck /></span><p className="card-kicker">Workspace security</p><h3>Private keys stay on the server.</h3><div className="secure-graphic" aria-hidden="true"><KeyRound /><span /><Database /></div>
          </article>
        </div>
      </section>

      <section className="landing-section architecture-section">
        <div className="architecture-panel">
          <div className="architecture-copy"><p className="landing-overline light">Built as one system</p><h2>Voice, knowledge, action, and memory.</h2><p>Vapi runs the conversation. Ringlya supplies the approved context, receives authenticated events, saves each outcome in PostgreSQL, and controls transfers from the server.</p><Link href="/pricing" className="text-link-light">Explore pricing <ArrowUpRight /></Link></div>
          <div className="architecture-graphic" aria-label="Ringlya technical flow">
            <div className="architecture-core"><Image src="/assets/ringlya-logo.png" width={74} height={74} alt="Ringlya" /></div>
            <div className="architecture-node node-vapi"><Radio /><span>Vapi<small>Conversation</small></span></div>
            <div className="architecture-node node-knowledge"><BookOpenText /><span>Knowledge<small>Approved facts</small></span></div>
            <div className="architecture-node node-data"><Database /><span>PostgreSQL<small>Call memory</small></span></div>
            <div className="architecture-node node-team"><Headphones /><span>Your team<small>Live control</small></span></div>
            <svg viewBox="0 0 640 420" role="presentation"><path d="M318 210 C250 150 205 112 116 88"/><path d="M318 210 C395 145 443 112 532 88"/><path d="M318 210 C245 276 196 317 106 338"/><path d="M318 210 C394 276 448 316 536 338"/></svg>
          </div>
        </div>
        <div className="technology-strip"><span>Powered by</span><b><Radio />Vapi</b><b><Database />PostgreSQL</b><b><ShieldCheck />Better Auth</b><b><MailCheck />Resend</b><b><Sparkles />Your approved AI model</b></div>
      </section>

      <section id="industries" className="landing-section industries-section">
        <div className="landing-section-heading centered"><p className="landing-overline">Made for busy phones</p><h2>A better first answer<br />across service businesses.</h2><p>Start with one location and one line. Teach Ringlya the details that make your business different.</p></div>
        <div className="industry-grid">
          {industries.map(({icon: Icon,name,text}, index) => <article key={name} className="industry-card"><span className={`industry-icon tone-${index + 1}`}><Icon /></span><h3>{name}</h3><p>{text}</p><span className="industry-link">Explore the flow <ChevronRight /></span></article>)}
        </div>
      </section>

      <section className="landing-section control-story-section">
        <div className="control-story-art" aria-hidden="true">
          <div className="story-map"><MapPin /><span className="map-ring ring-a" /><span className="map-ring ring-b" /><span className="map-ring ring-c" /></div>
          <div className="story-notification story-notification-a"><BellRing /><span><small>New call</small>AI is answering</span></div>
          <div className="story-notification story-notification-b"><MailCheck /><span><small>Outcome</small>Summary delivered</span></div>
          <div className="story-notification story-notification-c"><Headphones /><span><small>Takeover</small>Team connected</span></div>
        </div>
        <div className="control-story-copy"><p className="landing-overline">Stay informed, stay focused</p><h2>Your phone can be busy without your day becoming busy.</h2><p>Watch a live call only when you want to. When it ends, the important details are already organized and ready to review.</p><ul><li><Check />Live call status on the Calls screen</li><li><Check />Five-second dashboard refresh</li><li><Check />Summary and transcript on one record</li><li><Check />Optional email after each completed call</li></ul></div>
      </section>

      <section className="landing-section pricing-preview">
        <div className="pricing-preview-copy"><p className="landing-overline light">Simple launch pricing</p><h2>One focused receptionist.<br />A plan shaped around real call volume.</h2><p>See what is included now and how metered call usage will work when billing opens.</p><Link href="/pricing" className="landing-primary pale">View pricing <ArrowUpRight /></Link></div>
        <div className="pricing-preview-card"><span className="pricing-preview-badge">Founding access</span><div className="price-placeholder"><strong>Launch pricing</strong><small>Opening soon</small></div><ul><li><Check />Autonomous AI receptionist</li><li><Check />One connected phone line</li><li><Check />Live transfer and staff takeover</li><li><Check />Call summaries and transcripts</li><li><Check />Business knowledge controls</li></ul><Link href="/signup">Create your workspace <ArrowRight /></Link></div>
      </section>

      <section className="landing-section faq-section">
        <div className="landing-section-heading split-heading"><div><p className="landing-overline">Clear answers</p><h2>Before Ringlya<br />answers your first call.</h2></div><p>The product starts small on purpose: one workspace, one receptionist, one connected line, and a clear human fallback.</p></div>
        <div className="faq-grid">{frequentlyAsked.map(([question,answer], index) => <details key={question} open={index === 0}><summary><span>{String(index + 1).padStart(2,"0")}</span>{question}<i>+</i></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="final-cta-section">
        <div className="final-cta-orb orb-left" aria-hidden="true" /><div className="final-cta-orb orb-right" aria-hidden="true" />
        <span className="final-logo"><Image src="/assets/ringlya-logo.png" width={72} height={72} alt="" /></span>
        <p className="landing-overline light">Your next call can be different</p>
        <h2>Let Ringlya pick up.</h2>
        <p>Build the AI receptionist around the facts, voice, and transfer rules of your business.</p>
        <Link href="/signup" className="landing-primary pale">Create your receptionist <ArrowUpRight /></Link>
      </section>

      <MarketingFooter />
    </main>
  );
}
