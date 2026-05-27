# AK SIGN PPC 🪧

A premium, high-converting commercial sign marketing platform designed for **AK Sign**—an elite commercial signage manufacturer in Arlington Heights, IL. Built with a conversion-first philosophy using Next.js 16, React 19, and Tailwind CSS v4, this site hosts three specialized Pay-Per-Click (PPC) landing pages optimized for search campaigns.

## 🚀 Specialized Campaigns

- **`/lp/channel-letter-signs`**: LP-01 featuring premium red accent design.
- **`/lp/illuminated-signs`**: LP-02 featuring a striking, modern white monochrome architectural layout.
- **`/lp/vehicle-wraps`**: LP-03 featuring high-impact shine accents tailored for B2B fleet wraps.
- **`/thank-you`**: A conversion thank-you confirmation page (configured with `noindex` for tracking precision).

## 🛠️ Advanced Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + PostCSS (Highly tailored responsive grid components)
- **Form Handling & Validation**: React Hook Form + Zod (Strict schema validation)
- **Email Delivery**: Resend SDK (Instant transactional SMTP delivery for lead alerts)
- **Animations**: Framer Motion 12 + Lenis Scroll
- **UI Components**: Radix UI (Accordion and base primitives)
- **Testing Suite**: Vitest + React Testing Library (Complete unit & component integration tests)

## 📊 Conversion Tracking & Analytics

All tracking is routed via a unified Google Tag Manager container (**`GTM-T7QS4KD6`**), ensuring zero script overhead on initial load:
- **GA4 Configurations**: Unified GTM page views and event tracking.
- **Conversion Targets**: Automatic Google Ads conversion tracking on Lead Form Submissions.
- **Automated Fallbacks**: Integrated robust backend error catches that log delivery errors per-channel (Email vs. Telegram notifications).

## 💻 Development & Build Setup

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) and pnpm installed.

### Installation

```bash
# Clone the repository
git clone https://github.com/V1b3Harshal/aksign-ppc.git
cd aksign-ppc

# Install dependencies
pnpm install
```

### Local Development

```bash
# Run local dev server
pnpm dev
```
Open `http://localhost:3000` to inspect the project.

### Testing & Validation

```bash
# Run all unit tests
pnpm test

# Run type checking
pnpm typecheck

# Run Linter
pnpm lint
```

### Static Build & Export

```bash
# Compile and output static files
pnpm build
```

## ☁️ Deployment

Configured for high-speed deployment on **Cloudflare Pages**:
1. Connect your repository to Cloudflare Pages.
2. Select **Next.js (Static HTML Export)** preset or set:
   - **Build Command**: `pnpm build`
   - **Output Directory**: `out`
3. Configure environment variables like `RESEND_API_KEY`, `TG_BOT_TOKEN`, and `NEXT_PUBLIC_GTM_ID`.

---
Developed with passion by **Harshal** 🚀
