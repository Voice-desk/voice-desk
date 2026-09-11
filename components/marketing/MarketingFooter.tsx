import Link from "next/link";
import { ArrowUpRight, Mail, PhoneCall } from "lucide-react";
import BrandMark from "@/components/BrandMark";

export default function MarketingFooter() {
  return (
    <footer className="marketing-footer">
      <div className="marketing-footer-inner">
        <div className="marketing-footer-lead">
          <BrandMark inverse />
          <h2>Give every caller<br />a capable first answer.</h2>
          <Link href="/signup" className="footer-cta">Build your receptionist <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="footer-links">
          <div><p>Product</p><Link href="/#how">How it works</Link><Link href="/#features">Features</Link><Link href="/pricing">Pricing</Link><Link href="/login">Sign in</Link></div>
          <div><p>Use cases</p><Link href="/#industries">Hospitality</Link><Link href="/#industries">Restaurants</Link><Link href="/#industries">Service teams</Link><Link href="/#industries">Property teams</Link></div>
          <div><p>Company</p><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/signup"><Mail aria-hidden="true" />Talk to us</Link><Link href="/signup"><PhoneCall aria-hidden="true" />Get started</Link></div>
        </div>
      </div>
      <div className="marketing-footer-bottom"><span>© 2026 Ringlya</span><span>AI answers. Your team stays in control.</span></div>
    </footer>
  );
}
