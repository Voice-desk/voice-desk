import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Check, Headphones, MessageSquareText, PhoneCall, ShieldCheck, Sparkles, UserRoundCheck } from "lucide-react";
import BrandMark from "@/components/BrandMark";

const outcomes = [
  { icon: CalendarCheck, title: "Completes the request", text: "Uses a connected system when available, or records the exact outcome while the caller is still on the line." },
  { icon: MessageSquareText, title: "Answers from your facts", text: "Uses your hours, services, policies, and knowledge. Missing details are stated honestly." },
  { icon: UserRoundCheck, title: "Brings staff in only when needed", text: "Transfers urgent or authorized cases, and lets your team take over an active call." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f1e7] text-[#173e33]">
      <nav className="relative z-20 mx-auto flex max-w-[1240px] items-center justify-between px-5 py-5 lg:px-8">
        <BrandMark />
        <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <a href="#how" className="hover:text-[#e87654]">How it works</a>
          <a href="#control" className="hover:text-[#e87654]">Call control</a>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm font-bold sm:block">Sign in</Link>
          <Link href="/signup" className="rounded-full bg-[#123f33] px-5 py-2.5 text-sm font-bold text-[#fffaf0] shadow-[0_10px_30px_rgba(18,63,51,.2)] transition hover:-translate-y-0.5">Build your receptionist</Link>
        </div>
      </nav>

      <section className="relative mx-auto grid min-h-[730px] max-w-[1400px] items-center gap-10 px-5 pb-16 pt-8 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:pb-24">
        <div className="relative z-10 mx-auto max-w-[650px] lg:ml-auto">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b9cdbf] bg-white/60 px-3 py-1.5 text-xs font-bold uppercase tracking-[.14em] backdrop-blur">
            <Sparkles className="size-3.5 text-[#e87654]" /> AI handles the whole call
          </div>
          <h1 className="font-display text-[clamp(3.5rem,7vw,7.2rem)] font-bold leading-[.88] tracking-[-.075em]">
            Every call,<br /><span className="text-[#e87654]">handled.</span>
          </h1>
          <p className="mt-7 max-w-[590px] text-lg leading-8 text-[#45655c] sm:text-xl">
            Ringlya answers immediately, resolves routine requests, records the result, and transfers only when a person is truly needed.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/signup" className="group inline-flex items-center gap-2 rounded-full bg-[#e87654] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(232,118,84,.28)] transition hover:-translate-y-1">
              Create your receptionist <ArrowUpRight className="size-4 transition group-hover:rotate-45" />
            </Link>
            <a href="#how" className="inline-flex items-center gap-2 rounded-full border border-[#b9cdbf] bg-white/50 px-6 py-3.5 text-sm font-bold backdrop-blur">
              See the simple flow
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#58736b]">
            {['No call queue', 'No staff wait', 'Human takeover anytime'].map(item => <span key={item} className="flex items-center gap-1.5"><Check className="size-4 text-[#3b8a6d]" />{item}</span>)}
          </div>
        </div>

        <div className="relative min-h-[460px] lg:min-h-[650px]">
          <div className="absolute inset-0 overflow-hidden rounded-[40px] bg-[#123f33] shadow-[0_35px_80px_rgba(20,57,48,.28)] lg:rounded-[64px]">
            <Image src="/assets/ringlya-hero.png" fill alt="Abstract voice assistant connecting calls to bookings, services, and staff" className="object-cover object-center" priority sizes="(max-width: 1024px) 100vw, 58vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d3027]/70 via-transparent to-transparent" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3 sm:left-8 sm:right-auto sm:w-[440px]">
            <div className="glass-card rounded-3xl p-4 text-[#f7f1e4]"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#a9d7c2]"><span className="live-dot" />Live now</div><p className="mt-2 font-display text-2xl font-bold">AI is speaking</p><p className="mt-1 text-xs text-[#c9d9d2]">Booking a table for Friday</p></div>
            <div className="rounded-3xl bg-[#f4aa78] p-4 text-[#173e33]"><Headphones className="size-5" /><p className="mt-4 text-xs font-bold uppercase tracking-wider">Take over</p><p className="mt-1 text-sm font-semibold">One click when you want the call</p></div>
          </div>
        </div>
      </section>

      <section id="how" className="bg-[#123f33] px-5 py-24 text-[#f8f3e8] lg:px-8">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
            <div><p className="eyebrow text-[#8fd0b2]">A smaller product</p><h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-.05em] sm:text-6xl">Four screens.<br />One clear job.</h2></div>
            <div className="grid gap-4 sm:grid-cols-3">{outcomes.map(({ icon: Icon, title, text }, index) => <article key={title} className="rounded-[30px] border border-white/10 bg-white/[.055] p-6 transition hover:-translate-y-1 hover:bg-white/[.08]"><span className="grid size-11 place-items-center rounded-2xl bg-[#f4aa78] text-[#123f33]"><Icon className="size-5" /></span><p className="mt-8 text-xs font-bold text-[#8fd0b2]">0{index + 1}</p><h3 className="mt-2 font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-[#bdd0c8]">{text}</p></article>)}</div>
          </div>
        </div>
      </section>

      <section id="control" className="px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative rounded-[42px] bg-[#e8dfce] p-6 sm:p-10"><div className="rounded-[30px] bg-[#fffaf0] p-6 shadow-xl"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-[#d9efe4]"><PhoneCall className="size-5" /></span><div><p className="font-bold">Incoming call</p><p className="text-xs text-[#71877f]">2m 14s · booking request</p></div></div><span className="live-dot" /></div><div className="my-6 space-y-3"><div className="mr-12 rounded-2xl rounded-tl-sm bg-[#edf2ec] p-3 text-sm">Do you have a table for four this Friday?</div><div className="ml-12 rounded-2xl rounded-tr-sm bg-[#123f33] p-3 text-sm text-white">Yes. I can help with that. What time works best?</div></div><button className="w-full rounded-2xl bg-[#f4aa78] px-4 py-3 text-sm font-bold text-[#173e33]">Take over on my phone</button></div></div>
          <div><p className="eyebrow">You stay in control</p><h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-.05em] sm:text-6xl">Quiet when it’s routine. Present when it matters.</h2><p className="mt-6 text-lg leading-8 text-[#58736b]">Staff do not have to accept each call. Ringlya continues naturally until it completes the request, triggers a rule-based transfer, or a team member chooses to take over.</p><div className="mt-8 space-y-4">{[[ShieldCheck,'Grounded in your approved facts'],[PhoneCall,'Live calls and outcomes in one place'],[Headphones,'Staff transfer without a waiting queue']].map(([Icon,label]) => { const I = Icon as typeof ShieldCheck; return <div key={String(label)} className="flex items-center gap-3 font-semibold"><span className="grid size-10 place-items-center rounded-2xl bg-[#dceadf]"><I className="size-5" /></span>{String(label)}</div>})}</div></div>
        </div>
      </section>

      <footer className="border-t border-[#d5d5c7] px-5 py-8 lg:px-8"><div className="mx-auto flex max-w-[1180px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><BrandMark /><p className="text-sm text-[#71877f]">© 2026 Ringlya · Calls get handled.</p></div></footer>
    </main>
  );
}
