export interface BrandColors {
  bgMain: string;
  bgCard: string;
  bgSubtle: string;
  bgDark: string;
  bgDarkCard: string;
  heroGradient: string;
  cardGradient: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  accentPrimary: string;
  accentPrimaryHover: string;
  accentText: string;
  accentBorder: string;
  accentLightBg: string;
  gradientText: string;
  success: string;
  successText: string;
  successBorder: string;
  successLightBg: string;
  warning: string;
  warningText: string;
  warningLightBg: string;
  danger: string;
  dangerText: string;
  borderSubtle: string;
  borderFocus: string;
  ringFocus: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  popular?: boolean;
  features: string[];
  cta: string;
}

export interface SystemBrandConfig {
  name: string;
  tagline: string;
  currency: string;
  colors: BrandColors;
  typography: {
    fontFamily: string;
    heroHeading: string;
    sectionHeading: string;
    cardTitle: string;
  };
  pricingPlans: PricingPlan[];
  contactSupport: string;
  company: {
    contactEmail: string;
    supportPhone: string;
    officeAddress: string;
    description: string;
  };
  legal: {
    copyrightNotice: string;
    privacyPolicyUrl: string;
    termsOfServiceUrl: string;
    soc2Status: string;
    pciDssStatus: string;
  };
}

export const SYSTEM_BRAND_CONFIG: SystemBrandConfig = {
  name: "Voice Desk AI",
  tagline: "24/7 Virtual Receptionist — Never Miss a Guest Call, Reservation or Booking",
  currency: "$",
  contactSupport: "support@voicedesk.ai",
  company: {
    contactEmail: "support@voicedesk.ai",
    supportPhone: "+1 (888) 400-8942",
    officeAddress: "Miami, FL · London, UK · Lagos, NG",
    description: "The 24/7 AI voice receptionist and digital concierge for hospitality."
  },
  legal: {
    copyrightNotice: "© 2026 Voice Desk AI. All rights reserved.",
    privacyPolicyUrl: "/privacy",
    termsOfServiceUrl: "/terms",
    soc2Status: "SOC 2 Type II Certified",
    pciDssStatus: "PCI DSS Vault Compliant"
  },
  colors: {
    bgMain: "bg-slate-50/50",
    bgCard: "bg-white",
    bgSubtle: "bg-slate-100/80",
    bgDark: "bg-[#0F172A]",
    bgDarkCard: "bg-[#1E293B]",
    heroGradient: "bg-gradient-to-br from-purple-50/90 via-white to-purple-100/70",
    cardGradient: "bg-gradient-to-br from-white via-purple-50/20 to-purple-100/30",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-600",
    textMuted: "text-slate-400",
    textInverse: "text-white",
    accentPrimary: "bg-[#a855f7]",
    accentPrimaryHover: "hover:bg-[#9333ea]",
    accentText: "text-[#a855f7]",
    accentBorder: "border-[#a855f7]",
    accentLightBg: "bg-purple-50",
    gradientText: "bg-gradient-to-r from-[#a855f7] via-purple-600 to-violet-600 bg-clip-text text-transparent",
    success: "bg-emerald-500",
    successText: "text-emerald-600",
    successBorder: "border-emerald-500",
    successLightBg: "bg-emerald-50",
    warning: "bg-amber-500",
    warningText: "text-amber-600",
    warningLightBg: "bg-amber-50",
    danger: "bg-rose-500",
    dangerText: "text-rose-600",
    borderSubtle: "border-slate-200/80",
    borderFocus: "focus:border-[#a855f7]",
    ringFocus: "focus:ring-[#a855f7]"
  },
  typography: {
    fontFamily: "font-sans",
    heroHeading: "text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight",
    sectionHeading: "text-3xl sm:text-4xl font-bold tracking-tight",
    cardTitle: "text-xl font-semibold tracking-tight"
  },
  pricingPlans: [
    {
      id: "starter",
      name: "Starter",
      price: 49,
      period: "mo",
      description: "Perfect for single location cafes & boutique restaurants taking guest calls.",
      features: [
        "Up to 500 Call Minutes / mo",
        "24/7 Virtual Receptionist & Answering",
        "Automated Table Reservations",
        "Instant SMS/WhatsApp Booking Link",
        "Standard English & Spanish Voice",
        "Real-time Dashboard & Call Logs",
        "Email Support"
      ],
      cta: "Start 1 Month Free Trial"
    },
    {
      id: "growth",
      name: "Growth",
      price: 99,
      period: "mo",
      popular: true,
      description: "Ideal for busy restaurants, boutique hotels & resorts needing full PMS/POS integration.",
      features: [
        "Up to 1,500 Call Minutes / mo",
        "Everything in Starter, plus:",
        "Room Reservations & Front Desk Agent",
        "Direct POS & OpenTable/Resy Integration",
        "Custom Brand Voice & Persona",
        "Multilingual Support (20+ Languages)",
        "Call Recording & Sentiment Analytics",
        "Priority Support & Setup Concierge"
      ],
      cta: "Claim Growth Plan"
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 199,
      period: "mo",
      description: "Built for luxury hotels, multi-property resorts & restaurant chains with high volume.",
      features: [
        "Unlimited Call Minutes",
        "Everything in Growth, plus:",
        "Custom PMS Integration (Oracle Opera, Cloudbeds, etc.)",
        "Multi-Property Call Routing & Transfer",
        "Dedicated Account & Prompt Engineer",
        "Custom SLA & 99.99% Uptime Guarantee",
        "SOC 2 & PCI DSS Compliant Vault",
        "24/7 VIP Phone & Slack Support"
      ],
      cta: "Contact Enterprise Team"
    }
  ]
};

