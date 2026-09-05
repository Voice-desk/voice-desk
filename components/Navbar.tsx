"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import {
  PhoneCall,
  PhoneIncoming,
  Menu,
  X,
  ArrowRight
} from "lucide-react";

/**
 * Navbar Component
 * Primary sticky application header featuring brand logo, desktop navigation links,
 * section anchor triggers (#features, #how-it-works, #pricing, #faq), and mobile drawer toggle.
 * 
 * @ui_engineer_notes
 * - Backdrop filter applies backdrop-blur-xl with semi-transparent white (90% opacity).
 * - Sticky position ensures persistent navigation during scrolling.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Navigation Links & Section Anchor IDs
  const navLinks = [
    { href: "/#features", label: "Features" },
    { href: "/#how-it-works", label: "How it Works" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <a href="/" className="flex items-center space-x-2.5 group flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#a855f7] to-blue-600 text-white flex items-center justify-center shadow-md shadow-purple-500/25 group-hover:scale-105 transition-transform">
            <PhoneCall className="w-4 h-4" />
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              {SYSTEM_BRAND_CONFIG.name}
            </span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-purple-100 text-purple-700 border border-purple-200 uppercase tracking-wider">
              AI v4.5
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 text-sm font-semibold text-slate-600" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-purple-50 text-[#a855f7] font-bold"
                    : "hover:text-[#a855f7] hover:bg-slate-50"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-2.5 flex-shrink-0">
          <Link
            href="/login"
            className="navbar-demo px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs sm:text-sm font-bold border border-purple-200/80 transition-all flex items-center space-x-1.5 shadow-xs whitespace-nowrap"
          >
            <PhoneIncoming className="w-3.5 h-3.5 text-[#a855f7]" />
            <span>Try Live Demo</span>
          </Link>
          <Link
            href="/login"
            className="navbar-signin px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#a855f7] hover:bg-slate-100 transition-all whitespace-nowrap"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#a855f7] via-blue-600 to-purple-700 hover:from-purple-700 hover:to-blue-800 text-white text-xs sm:text-sm font-bold shadow-md shadow-purple-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center space-x-1.5 whitespace-nowrap"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="navbar-mobile lg:hidden border-b border-slate-200 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`navbar-mobile-link py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                  pathname === link.href ? "bg-purple-50 text-[#a855f7] font-bold" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 space-y-2.5 border-t border-slate-100">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="navbar-demo w-full py-2.5 rounded-xl bg-purple-50 text-purple-700 text-center font-bold border border-purple-200 flex items-center justify-center space-x-2 text-sm"
            >
              <PhoneIncoming className="w-4 h-4 text-[#a855f7]" />
              <span>Try Live Demo</span>
            </Link>
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="navbar-signin w-full py-2.5 rounded-xl bg-[#a855f7] text-white text-center font-bold text-sm block"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
