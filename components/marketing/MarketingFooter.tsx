import Link from "next/link";
import { ArrowUpRight, Mail, PhoneCall } from "lucide-react";
import BrandMark from "@/components/BrandMark";

export default function MarketingFooter() {
  return (
    <footer className="marketing-footer">
      <div className="marketing-footer-inner">
        <div className="marketing-footer-lead">
          <BrandMark inverse />
          <h2>Let Sarah answer<br />the next call.</h2>
          <Link href="/#book-demo" className="footer-cta">Book a demo <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="footer-links">
          <div><p>Product</p><Link href="/#features">Features</Link><Link href="/#team">Meet the team</Link><Link href="/#how">How it works</Link><Link href="/pricing">Pricing</Link></div>
          <div><p>Solutions</p><Link href="/#features">Inbound calls</Link><Link href="/#features">Outbound campaigns</Link><Link href="/#features">Call analytics</Link><Link href="/#features">SMS follow-up</Link></div>
          <div><p>Company</p><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/#book-demo"><Mail aria-hidden="true" />Talk to us</Link><Link href="/#sarah-phone"><PhoneCall aria-hidden="true" />Call Sarah</Link></div>
        </div>
      </div>
      <div className="marketing-footer-bottom"><span>© 2026 Ringlya</span><span>AI answers. Your team stays in control.</span></div>
    </footer>
  );
}
