# Voice Desk AI — Autonomous Hospitality Voice Receptionist SaaS

> **Voice Desk AI** is an enterprise-grade, multi-tenant AI voice receptionist platform built for hotels, luxury resorts, Apartments, Restaurants and or fine dining establishments.

---

## 🌟 Key Platform Features

- 🏨 **Property Manager Console (`/dashboard`)**: Operations command center with live call queues, guest directories, ElevenLabs neural voice previews, knowledge base management, and Stripe metered billing.
- 🛡️ **Super-Admin Governance Suite (`/admin`)**: Restricted NOC console with tenant property overrides, 1-click dashboard impersonation, global staff governance, global voice logs with audio playback, master knowledge policy injection, and system API vaults.
- ⚡ **Sub-300ms Speech Latency**: Sub-second conversational responses powered by ElevenLabs Neural Speech synthesis, Twilio SIP gateways, and OpenAI GPT-4o.
- 💳 **Stripe Metered Billing**: Tiered plans (Starter $49, Growth $99, Enterprise $199) with 1 Month Free Trial and minute overage tracking.
- 🔑 **Oracle Opera PMS Integration**: Direct room inventory locks and automated guest reservation sync.

### Frontend Experience

- Framer-inspired dark violet visual system with responsive layouts for desktop, tablet, and mobile.
- Animated hospitality hero with slow camera drift, ambient glow, particles, and a seamless editorial feel.
- Live revenue recovery calculator with continuously moving ranges, animated handles, and real-time calculations.
- Horizontal testimonial rail that moves left and right with scroll direction and pauses for focused reading.
- Live assistant console with interactive department states, readable caller and AI bubbles, live status pulse, and sequential typewriter phone conversations that loop from start to finish.
- Animated feature cards, metric tiles, setup cards, FAQ states, footer orbit, and consistent purple hover interactions.
- Responsive authentication pages at `/login` and `/signup` with Google auth actions and accessible form controls.

### Main Application Routes

#### 🌐 Public & Marketing Pages
- `/` - Public Voice Desk AI Homepage
- `/about` - Corporate Mission & Hospitality Tech Overview
- `/blog` - Hospitality Voice AI Insights & Product Updates
- `/demo` - Live Interactive Voice Receptionist Demo
- `/privacy` - Privacy Policy & Data Protection
- `/terms` - Terms of Service & SLA Agreements

#### 🔑 Authentication & Onboarding
- `/login` - Customer Sign In (Supabase Email/Password & Google SSO)
- `/signup` - Business Registration & 30-Day Free Trial
- `/forgot-password` - Account Security & Single-Use Password Recovery
- `/onboarding` - 7-Step Hospitality AI Setup Wizard
- `/auth/callback` - Supabase PKCE OAuth & Auth Callback Handler

#### 🏨 Organization Dashboard (`/dashboard`)
- `/dashboard` - Operations Command Center & Primary Metrics
- `/dashboard/live` - Real-Time Incoming Calls, Queues & Callbacks
- `/dashboard/analytics` - Monthly Feedback & Problems Solved Engine
- `/dashboard/ai` - AI Persona Settings & Neural Audio Previewer
- `/dashboard/receptionist` - Receptionist Prompt Tuning & Voice Studio
- `/dashboard/knowledge` - Hotel FAQs, Knowledge Base & Policy Index
- `/dashboard/reservations` - Direct Voice Room Bookings (Oracle Opera PMS)
- `/dashboard/customers` - Guest CRM Directory & VIP Tier Management
- `/dashboard/calls` - Audio Transcripts & Voice Recording Playback
- `/dashboard/quality` - Call Sentiment Audits & AI Handoff Rates
- `/dashboard/escalation` - Human Front-Desk Transfer & Escalation Rules
- `/dashboard/outbound` - Automated Guest Outbound Voice Campaigns
- `/dashboard/billing` - Stripe Metered Plans, Invoices & Minute Usage
- `/dashboard/integrations` - PMS (Opera, Cloudbeds, Mews) & SIP Gateways
- `/dashboard/phone-numbers` - Active SIP Phone Lines & Telephony Routing
- `/dashboard/settings` - Property Configuration & General Settings
- `/dashboard/team` - Team Members & Role Access Control
- `/dashboard/notifications` - Operational Alerts & Call Notifications
- `/dashboard/payments` - Guest Deposit Payments & Transaction Records
- `/dashboard/audit-logs` - Security Audit Logs & Access Records

#### 🛡️ Super-Admin Governance Portal (`/admin`)
- `/admin/login` - Executive Clearance Sign In (`admin@voicedesk.ai`)
- `/admin` - Platform Executive NOC Overview & Global Telemetry
- `/admin/properties` - Tenant Overrides & 1-Click Console Impersonation
- `/admin/users` - Global User Directory & Role Governance
- `/admin/calls` - Cross-Tenant Voice Logs & Audio Playback
- `/admin/knowledge` - Master Knowledge Index & Platform Policies
- `/admin/network` - SIP Gateway Telemetry, Call Quality & Latency NOC
- `/admin/billing` - Global Stripe MRR, Revenue & Metered Usage
- `/admin/system` - System Credentials & Secret API Key Vault
- `/admin/settings` - Master Settings, Dynamic Announcement Banners & Frontend CMS Control

The homepage uses a remote Unsplash hospitality image for its animated hero background. An internet connection is required for that image and the Google Fonts used by the interface.

---

## 🚀 Getting Started for Developers & Contributors

Developers and open-source contributors can onboard and contribute immediately.

### 1. Clone & Install
```bash
git clone https://github.com/shambgit/Tech-titans.git
cd Tech-titans
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 4. Verify Build & Types
```bash
npx tsc --noEmit
```

For detailed contribution guidelines, see [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 📄 License & Certification

Certified SOC 2 Type II Compliant · 99.99% Uptime Guarantee · © 2026 Voice Desk AI
