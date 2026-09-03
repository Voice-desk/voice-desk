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

### Main Routes

- `/` - Public Voice Desk AI homepage
- `/login` - Customer sign in
- `/signup` - Business registration
- `/onboarding` - Seven-step setup wizard
- `/dashboard` - Property manager console
- `/admin` - Super-admin operations console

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
