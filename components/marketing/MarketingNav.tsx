"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "@/components/BrandMark";

export default function MarketingNav() {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll to hash target on initial load if hash is present
    if (window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          if (id === "book-demo") {
            window.dispatchEvent(new CustomEvent("focus-demo-form"));
          }
        }, 150);
      }
    }

    // Capture-phase click listener to handle same-page hash links even when the hash in URL hasn't changed
    const handleHashClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href === "#book-demo" || href === "/#book-demo") {
        if (window.location.pathname === "/") {
          e.preventDefault();
          e.stopPropagation();
          const element = document.getElementById("book-demo");
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.pushState(null, "", "#book-demo");
            window.dispatchEvent(new CustomEvent("focus-demo-form"));
          }
        }
      } else if (href.startsWith("#") || href.startsWith("/#")) {
        const hash = href.split("#")[1];
        if (hash && window.location.pathname === "/") {
          const element = document.getElementById(hash);
          if (element) {
            e.preventDefault();
            e.stopPropagation();
            element.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.pushState(null, "", `#${hash}`);
          }
        }
      }
    };

    document.addEventListener("click", handleHashClick, { capture: true });
    return () => document.removeEventListener("click", handleHashClick, { capture: true });
  }, [pathname]);

  const scrollToBookDemo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      const element = document.getElementById("book-demo");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", "#book-demo");
        window.dispatchEvent(new CustomEvent("focus-demo-form"));
      }
    }
  };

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
          <Link
            href="/#book-demo"
            className="marketing-cta"
            onClick={scrollToBookDemo}
            aria-label="Book a demo"
          >
            <span className="marketing-cta-long">Book a demo</span>
            <span className="marketing-cta-short">Book demo</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}

