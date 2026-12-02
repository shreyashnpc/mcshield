# MCShield — Minecraft DDoS Protection & Proxy Control Plane

MCShield is a full-featured Next.js 14 + TypeScript + Tailwind CSS platform for managing DDoS-protected Minecraft reverse proxies, real-time XDP mitigation rules, traffic analytics, billing tiers, support tickets, and platform administration.

**Live Portfolio Demo:** [https://shreyashnpc.github.io/mcshield/](https://shreyashnpc.github.io/mcshield/)

## Highlights & Features

- **3D Interactive Hero & Edge Network Simulator**: Interactive Spline 3D hero paired with a real-time Anycast PoP scrubbing simulator (`Frankfurt`, `Mumbai`, `Singapore`, `New York`) where visitors can trigger simulated volumetric/bot attacks and observe XDP packet filtering live.
- **Full Operator Control Plane (`/dashboard`)**:
  - **Overview**: Real-time proxy health, mitigated attack counts, active subscription limits, and quick actions.
  - **Proxy Management (`/dashboard/proxies`)**: Create, edit, delete, and inspect TCP/UDP Minecraft proxies with Proxy Protocol v2 support and one-click connection string copying.
  - **Anti-Bot & Firewall (`/dashboard/firewall`)**: Global and per-proxy configuration for Anti-Bot ML filtering, blocked client versions, SYN flood protection, and per-second rate limiting.
  - **Analytics (`/dashboard/analytics`)**: Interactive `recharts` visualizations for traffic volume, blocked attack spikes, latency trends, bandwidth consumption, and attack-vector breakdown.
  - **Alerts & Incident Feed (`/dashboard/alerts`)**: Email/Discord webhook alert routing, severity thresholds, and live simulated attack alert triggers.
  - **Subscription & Plan Recommender (`/pricing`, `/dashboard/subscription`)**: Multi-region PoP pricing (`Mumbai/Delhi`, `Singapore`, `Germany`, `USA/NA`), an interactive 6-step Plan Recommender wizard, and instant tier switching.
  - **Support & Account (`/support`, `/dashboard/support`, `/dashboard/account`)**: Full ticket creation/conversation threads, profile settings, and API key management.
  - **Admin Console (`/admin`)**: User CRUD, subscription overrides, system monitoring, managed proxy inventory, billing overview, and ticket status management.
- **Zero-Config Portfolio Demo Mode**: Automatically runs with a persistent client-side `localStorage` store when external Supabase/backend credentials are not configured, enabling 1-click demo login (`Demo User` and `Demo Admin`) on GitHub Pages.

## Tech Stack

- **Framework**: Next.js 14 (App Router, Static Export)
- **Language**: TypeScript
- **Styling & Motion**: Tailwind CSS, Framer Motion, Lucide Icons
- **Data Visualization**: Recharts
- **3D Scene**: `@splinetool/react-spline`
- **Optional Auth/DB**: Supabase (`@supabase/supabase-js`)

## Local Development

```bash
npm install
npm run dev
```

To build the static production bundle:

```bash
npm run build
```

If deploying with live Supabase credentials, configure `.env.local` using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
