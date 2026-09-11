import Link from "next/link";
import BrandMark from "@/components/BrandMark";

export default function TermsPage() {
  return <main className="min-h-screen bg-[#f4f0e6] px-5 py-8 text-[#173e33]"><div className="mx-auto max-w-3xl"><BrandMark /><article className="panel mt-12"><p className="eyebrow">Pre-launch document</p><h1 className="mt-3 font-display text-4xl font-bold tracking-[-.05em]">Terms need owner and market details</h1><p className="mt-5 text-sm leading-7 text-[#58736b]">Commercial terms have not been invented for this build. Before launch, add the operating company, supported countries, pricing, service limits, cancellation rules, acceptable use, and the exact responsibility split for bookings, transfers, and third-party providers.</p><Link href="/" className="secondary-button mt-8">Return home</Link></article></div></main>;
}
