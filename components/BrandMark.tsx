import Image from "next/image";
import Link from "next/link";

export default function BrandMark({ inverse = false, compact = false }: { inverse?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Ringlya home">
      <span className="grid size-10 place-items-center overflow-hidden rounded-[14px] bg-[#f6f1e7] shadow-[0_8px_24px_rgba(0,0,0,.16)]">
        <Image src="/assets/ringlya-logo-black.png" width={40} height={40} alt="" className="size-10 object-contain" priority />
      </span>
      {!compact && <span className={`font-display text-xl font-semibold tracking-[-0.035em] ${inverse ? "text-[#fbf8ef]" : "text-[#161616]"}`}>Ringlya</span>}
    </Link>
  );
}
