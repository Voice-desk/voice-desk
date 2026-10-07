import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "@/components/BrandMark";

export default function MarketingNav() {
  return (
    <header className="marketing-nav-shell">
      <nav className="marketing-nav" aria-label="Main navigation">
        <BrandMark />
        <div className="marketing-nav-links">
          <Link href="/#features">Features</Link>
          <Link href="/#team">Meet the team</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/pricing">Pricing</Link>
        </div>
        <div className="marketing-nav-actions">
          <Link href="/login" className="marketing-login">Sign in</Link>
          <Link href="/#book-demo" className="marketing-cta">
            <span className="marketing-cta-long">Book a demo</span>
            <span className="marketing-cta-short">Book demo</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
