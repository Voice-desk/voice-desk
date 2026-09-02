# Voice Desk AI

Voice Desk AI is an automated phone receptionist for hotels and restaurants. It handles guest calls 24/7, answers inquiries about bookings and room rates, integrates with Property Management Systems (PMS) like Oracle Opera Cloud, and sends instant SMS links for room and dining deposits.

Built by **Team Tech-Titans**.

---

## Technical Stack

- **Framework**: Next.js 15 (App Router)
- **UI & Components**: React 19, Tailwind CSS, Lucide Icons
- **Language**: TypeScript
- **Audio & Telephony**: ElevenLabs Neural TTS, Deepgram ASR, Twilio SIP

---

## Project Structure & Routes

### Public Pages
- `/` — Homepage with assistant showcase, ROI calculator, and live call modal
- `/hotels` — Hotel & Resort virtual front desk page
- `/restaurants` — Restaurant table booking & menu concierge page
- `/demo` — Interactive in-browser call simulator
- `/pricing` — Pricing breakdown ($49, $99, $199 / month)
- `/about` — Platform overview and security standards
- `/company` — Company information and careers
- `/contact` — Support and sales inquiry form
- `/login` — Console login portal
- `/forgot-password` — Password reset request page

### Property Manager Console (`/dashboard`)
- `/dashboard` — Main operations overview, KPI metrics, and system status
- `/dashboard/logs` — Real-time call logs, transcripts, and audio player drawer
- `/dashboard/receptionist` — Persona tone configuration, Pidgin dialect tuning, and prompt guardrails
- `/dashboard/settings` — Business profile, operating hours, room inventory rates, and SIP configuration

### Super-Admin Console (`/admin`)
- `/admin` — Master platform overview and property provisioning
- `/admin/properties` — Tenant property directory and subscription filtering
- `/admin/network` — Global voice network NOC and node latency checks
- `/admin/billing` — Monthly Recurring Revenue (MRR) and Stripe invoice logs
- `/admin/system` — API keys management and SOC 2 audit logs

---

## Local Development Setup

### 1. Requirements
- Node.js 18.0 or higher
- npm or yarn

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/shambgit/Tech-titans.git
cd Tech-titans
npm install
```

### 3. Running Locally

Start the Next.js development server:

```bash
npm run dev
```

The application will start on `http://localhost:3000`.

### 4. Production Build

To create an optimized production build:

```bash
npm run build
npm run start
```

---

## Team Workflow & Contributing

When contributing to this repository:

1. Pull the latest code from `main`:
   ```bash
   git pull origin main
   ```
2. Create a new feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git add .
   git commit -m "Add feature description"
   ```
4. Push your branch to GitHub and create a Pull Request:
   ```bash
   git push origin feature/your-feature-name
   ```

---

## Pricing Tiers

- **Starter ($49/mo)** — 1,000 minutes/mo, 1 phone line, standard PMS sync
- **Growth ($99/mo)** — 3,000 minutes/mo, 4 SIP trunk lines, accent tuning
- **Enterprise ($199/mo)** — Unlimited minutes, dedicated gateway node, priority 24/7 SLA

---

## License & Team

Developed for team collaboration by **Tech-Titans**.  
Repository: [shambgit/Tech-titans](https://github.com/shambgit/Tech-titans)
