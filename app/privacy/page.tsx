import Link from "next/link";
import BrandMark from "@/components/BrandMark";

export default function PrivacyPage() {
  return <main className="min-h-screen bg-[#f4f0e6] px-5 py-8 text-[#173e33]"><div className="mx-auto max-w-3xl"><BrandMark /><article className="panel mt-12"><p className="eyebrow">Pre-launch document</p><h1 className="mt-3 font-display text-4xl font-bold tracking-[-.05em]">Privacy policy pending legal review</h1><p className="mt-5 text-sm leading-7 text-[#58736b]">The application currently stores account data, business configuration, call metadata, transcripts, optional recordings, and request outcomes. A jurisdiction-specific privacy policy, data-retention schedule, processor list, and recording-consent language must be approved before public launch.</p><Link href="/" className="secondary-button mt-8">Return home</Link></article></div></main>;
}
