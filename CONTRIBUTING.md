# Contributing to Voice Desk AI

Welcome! We are excited that you are interested in contributing to **Voice Desk AI** — the premier autonomous AI receptionist platform for hotels, resorts, and fine dining establishments.

This guide outlines our development workflow, coding standards, environment setup, and pull request procedures to help you contribute seamlessly.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
Ensure you have the following installed on your local machine:
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**: Latest version

### 2. Clone the Repository
```bash
git clone https://github.com/shambgit/Tech-titans.git
cd Tech-titans
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Copy the environment template file:
```bash
cp .env.example .env.local
```
Fill in your API credentials (Twilio, ElevenLabs, OpenAI, Stripe) in `.env.local`.

### 5. Launch Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Code Verification & Type Checking

Before submitting a pull request, always run the TypeScript compiler to ensure zero compilation or type errors:

```bash
npx tsc --noEmit
```

All contributions MUST pass `npx tsc --noEmit` with **0 errors**.

---

## 📂 Codebase Architecture & Key Routes

```
├── app/
│   ├── page.tsx                      # Public Landing Page (1 Month Free Trial)
│   ├── login/page.tsx                # Customer / Property Manager Sign In
│   ├── signup/page.tsx               # Self-Serve Registration Portal
│   ├── onboarding/page.tsx           # 7-Step Interactive Setup Wizard
│   ├── dashboard/                    # Property Manager Console
│   │   ├── page.tsx                  # Operations Command Center
│   │   ├── live/page.tsx             # Live Calls & Real-time Queue
│   │   ├── ai/page.tsx               # Voice Persona & ElevenLabs Preview
│   │   ├── knowledge/page.tsx        # FAQ & Policy Knowledge Base
│   │   └── billing/page.tsx          # Stripe Metered Billing & Minutes Meter
│   └── admin/                        # Super-Admin NOC Console
│       ├── login/page.tsx            # Executive Admin Clearance Portal
│       ├── page.tsx                  # Master Platform Overview
│       ├── properties/page.tsx       # Multi-Tenant Master Overrides & Impersonation
│       ├── users/page.tsx            # Global Staff Security & Access Governance
│       ├── calls/page.tsx            # Global Voice Logs & Transcript Audio Player
│       ├── knowledge/page.tsx        # Master Knowledge Base & Emergency Injector
│       ├── network/page.tsx          # Voice Network NOC Latency Monitor
│       ├── billing/page.tsx          # Stripe MRR Platform Revenue Analytics
│       ├── system/page.tsx           # Global AI Engine & Provider Vault
│       └── settings/page.tsx         # Master Platform Settings & Webhooks
├── components/                       # Reusable UI Components & Modals
├── lib/                              # Brand Configuration & Core Utilities
└── .env.example                      # Production Environment Keys Template
```

---

## 🎨 Design System & Coding Standards

1. **Design Theme**: Signature luxury light theme (`bg-slate-50/90`, `bg-white rounded-3xl border border-slate-200/90 shadow-sm`, high-contrast text, indigo gradients `#4F46E5`).
2. **Mobile First**: All UI components must use responsive Tailwind breakpoints (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`, `flex-col md:flex-row`).
3. **Table Responsiveness**: Wrap all data tables with `overflow-x-auto`.
4. **Human Copywriting**: Use authentic hospitality terminology (*Oracle Opera PMS*, *Paystack Deposit SMS*, *Deluxe Ocean King Suite*).

---

## 📬 Submitting Pull Requests

1. Fork the repo and create your branch from `main`:
   ```bash
   git checkout -b feature/amazing-feature
   ```
2. Commit your changes with clear, descriptive commit messages:
   ```bash
   git commit -m "feat(admin): add real-time emergency policy injector"
   ```
3. Push to your branch:
   ```bash
   git push origin feature/amazing-feature
   ```
4. Open a Pull Request on GitHub against the `main` branch.

Thank you for helping build the future of hospitality AI voice operations!
