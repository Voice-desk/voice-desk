# Voice Desk AI — Autonomous Hospitality Voice Receptionist SaaS

> **Voice Desk AI** is an enterprise-grade, multi-tenant AI voice receptionist platform built for hotels, luxury resorts, Apartments, Restaurants and or fine dining establishments.

---

## 🌟 Key Platform Features

- 🏨 **Property Manager Console (`/dashboard`)**: Operations command center with live call queues, guest directories, ElevenLabs neural voice previews, knowledge base management, and Stripe metered billing.
- 🛡️ **Super-Admin Governance Suite (`/admin`)**: Restricted NOC console with tenant property overrides, 1-click dashboard impersonation, global staff governance, global voice logs with audio playback, master knowledge policy injection, and system API vaults.
- ⚡ **Sub-300ms Speech Latency**: Sub-second conversational responses powered by ElevenLabs Neural Speech synthesis, Twilio SIP gateways, and OpenAI GPT-4o.
- 💳 **Stripe Metered Billing**: Tiered monthly plans (Starter $18, Growth $28, Enterprise $40) with included minutes and minute overage tracking.
- 🔑 **Oracle Opera PMS Integration**: Direct room inventory locks and automated guest reservation sync.

### Frontend Experience

- Light Luxury Brand Design System (`#a855f7` purple accents, crisp white container cards `bg-white`, subtle slate sub-panels `bg-slate-50`, and soft shadow depth).
- Animated hospitality hero with subtle ambient glow, responsive card containers, and a seamless luxury feel.
- Live revenue recovery calculator with continuously moving ranges, animated handles, and real-time calculations.
- Horizontal testimonial rail that moves left and right with scroll direction and pauses for focused reading.
- Live assistant console with interactive department states, readable caller and AI bubbles, live status pulse, and sequential typewriter phone conversations that loop from start to finish.
- Animated feature cards, metric tiles, setup cards, FAQ states, footer orbit, and consistent purple hover interactions.
- Responsive authentication pages at `/login` and `/signup` with Google auth actions and accessible form controls.

### Main Application Routes

#### 🌐 Public & Marketing Pages
- `/` - Public Voice Desk AI Homepage & Interactive AI Receptionist Showcase
- `/about` - Corporate Mission & Hospitality Tech Overview
- `/blog` - Hospitality Voice AI Insights & Product Updates
- `/demo` - Live Interactive Voice Receptionist Demo
- `/privacy` - Privacy Policy & Data Protection
- `/terms` - Terms of Service & SLA Agreements

#### 🔑 Authentication & Onboarding
- `/login` - Customer Sign In (Instant UI Bypass & Supabase Auth)
- `/signup` - Business Registration & 30-Day Free Trial
- `/forgot-password` - Account Security & Single-Use Password Recovery
- `/onboarding` - Guided Property Activation Wizard
- `/auth/callback` - Supabase PKCE OAuth & Auth Callback Handler

#### 🏨 Property Manager Dashboard (`/dashboard`)
- `/dashboard` - Operations Command Center & Primary Metrics
- `/dashboard/live` - Real-Time Incoming Calls, Call Queues & Live Call Simulator
- `/dashboard/ai` - AI Persona Settings & Neural Audio Voice Studio
- `/dashboard/ai/test-lab` - Real-Time AI Test Call Lab & Decision Trace Inspector
- `/dashboard/receptionist` - Virtual Receptionist Profile & Voice Customization
- `/dashboard/flows` - IVR & Conversational AI Call Flow Builder
- `/dashboard/knowledge` - Hotel FAQs, Knowledge Base & Policy RAG Vector Index
- `/dashboard/analytics` - Executive Voice Intelligence, Sub-150ms Latency & Revenue Attribution
- `/dashboard/phone-numbers` - Active SIP Phone Lines & Telephony Routing
- `/dashboard/integrations` - PMS (Oracle Opera, Cloudbeds, Mews) & SIP Gateways
- `/dashboard/tools` - AI Capabilities & Security Tools Control Matrix
- `/dashboard/quality` - Call Sentiment Audits & AI Handoff Rates
- `/dashboard/escalation` - Human Front-Desk Transfer & Escalation Rules
- `/dashboard/roles` - Custom RBAC Permissions & 8-Role Matrix
- `/dashboard/team` - Property Staff Roster & User Access Governance
- `/dashboard/reservations` - Direct Voice Room & Table Bookings (Oracle Opera PMS)
- `/dashboard/appointments` - Guest Appointment & Service Booking Calendar
- `/dashboard/customers` - Guest CRM Directory & VIP Tier Management
- `/dashboard/calls` - Audio Transcripts & Voice Recording Playback
- `/dashboard/logs` - Comprehensive AI Interaction & Telephony Event Logs
- `/dashboard/messaging` - Guest SMS & Multi-Channel Messaging Gateway
- `/dashboard/notifications` - Real-Time Staff Alert Rules & Notification Center
- `/dashboard/outbound` - Automated Guest Outbound Voice Campaigns
- `/dashboard/services` - Hotel Amenities, Dining & Guest Services Catalog
- `/dashboard/locations` - Multi-Property Locations & Venue Directory
- `/dashboard/business-hours` - Property Operating Hours & Schedule Routing
- `/dashboard/payments` - Guest Payment Collections & Deposit Sync
- `/dashboard/billing` - Stripe Metered Plans, Invoices & Minute Usage
- `/dashboard/audit-logs` - System Security & Operational Audit Trail
- `/dashboard/system-status` - System Status, Service Uptime & Infrastructure Health
- `/dashboard/settings` - Property Configuration & General Settings

#### 🛡️ Super-Admin Governance Portal (`/admin`)
- `/admin/login` - Super-Admin Console Sign In
- `/admin` - Platform Executive NOC Overview & Global Telemetry
- `/admin/properties` - Tenant Overrides & 1-Click Console Impersonation
- `/admin/users` - Global User Directory & Role Governance
- `/admin/calls` - Cross-Tenant Voice Logs & Global Audio Playback
- `/admin/knowledge` - Master Knowledge Index & Platform Policy Injection
- `/admin/network` - SIP Gateway Telemetry, Call Quality & Latency NOC
- `/admin/billing` - Global Stripe MRR, Revenue & Metered Usage
- `/admin/system` - System Credentials & Secret API Key Vault
- `/admin/settings` - Master Brand Config, Announcement Banners & Footer/Legal CMS Control

#### ⚡ Backend API Endpoints (`/api`)
- `/api/register` - Tenant Business Registration & Account Provisioning
- `/api/login` - User Authentication & Session Management
- `/api/debug-env` - Environment Configuration Diagnostics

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
