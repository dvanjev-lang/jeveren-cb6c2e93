# JobFlow AI - Automated Job Application Platform

> Intelligent job scraping, CV matching, and automated application filling powered by Claude AI

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Claude AI](https://img.shields.io/badge/Claude-API-orange?style=flat-square)](https://anthropic.com/)

---

## What is JobFlow AI?

JobFlow AI is a SaaS platform that automates the job application process end-to-end:

- **Scrapes** job listings from LinkedIn and Indeed in real-time
- **Matches** your CV against job descriptions using Claude AI (semantic scoring)
- **Auto-fills** application forms with personalized, AI-generated content
- **Tracks** all applications with a per-board analytics dashboard
- Built for job seekers, freelancers, and recruitment teams doing bulk screening

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Features Setup](#features-setup)
  - [Job Board Scrapers](#job-board-scrapers)
  - [Claude AI Integration](#claude-ai-integration)
  - [Application Form Filling](#application-form-filling)
  - [Analytics Dashboard](#analytics-dashboard)
- [Database Setup](#database-setup)
- [Authentication Setup](#authentication-setup)
- [Running in Production](#running-in-production)
- [Subscription & Billing](#subscription--billing)
- [API Reference](#api-reference)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | 18.17+ | Use [nvm](https://github.com/nvm-sh/nvm) to manage versions |
| npm / pnpm | 9+ / 8+ | pnpm recommended for speed |
| Git | 2.40+ | |
| PostgreSQL | 15+ | Or use a hosted provider (Supabase, Neon) |
| Redis | 7+ | Required for job queue and rate limiting |

You will also need API keys for:

- **Anthropic Claude** — CV matching and content generation
- **Stripe** — Subscription billing
- **BrightData / ScraperAPI** — Proxy rotation for scraping (optional but recommended)
- **NextAuth provider** — Google OAuth or email magic links

---

## Quick Start

### 1. Clone the repository

git clone https://github.com/jeveren-cb6c2e93/jobflow-ai.git
cd jobflow-ai

### 2. Install dependencies

pnpm install

Or with npm:

npm install

### 3. Copy environment variables

cp .env.example .env.local

Fill in all required values — see [Environment Variables](#environment-variables) below.

### 4. Set up the database

pnpm db:generate
pnpm db:migrate
pnpm db:seed

### 5. Start the development server

pnpm dev

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Create a `.env.local` file in the project root. All variables marked **required** must be set before the app will start.

### Core Application

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=JobFlow AI
NODE_ENV=development

### Database

DATABASE_URL=postgresql://user:password@localhost:5432/jobflow
DIRECT_URL=postgresql://user:password@localhost:5432/jobflow

> For Supabase: find these in Project Settings → Database → Connection String

### Redis (Job Queue)

REDIS_URL=redis://localhost:6379
REDIS_TOKEN=your_redis_token_here

> For Upstash Redis: use the REST URL and token from your dashboard

### Authentication (NextAuth)

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate_with_openssl_rand_base64_32

GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret

> Generate NEXTAUTH_SECRET: `openssl rand -base64 32`

### Claude AI (Anthropic)

ANTHROPIC_API_KEY=sk-ant-your_key_here
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022
CLAUDE_MAX_TOKENS=4096

> Get your key at [console.anthropic.com](https://console.anthropic.com/)

### Job Board Scraping

SCRAPER_PROXY_URL=https://proxy.brightdata.com
SCRAPER_PROXY_USERNAME=your_brightdata_username
SCRAPER_PROXY_PASSWORD=your_brightdata_password

SCRAPERAPI_KEY=your_scraperapi_key
SCRAPE_INTERVAL_MINUTES=30
MAX_CONCURRENT_SCRAPERS=5

> Without proxy credentials the scraper runs in direct mode — expect rate limiting on high volumes

### Stripe (Billing)

STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

STRIPE_PRICE_STARTER=price_starter_plan_id
STRIPE_PRICE_PRO=price_pro_plan_id
STRIPE_PRICE_ENTERPRISE=price_enterprise_plan_id

> Run `stripe listen --forward-to localhost:3000/api/webhooks/stripe` for local webhook testing

### Email (Transactional)

RESEND_API_KEY=re_your_resend_api_key
EMAIL_FROM=noreply@jobflowai.com

### Feature Flags (optional)

ENABLE_LINKEDIN_SCRAPER=true
ENABLE_INDEED_SCRAPER=true
ENABLE_AUTO_APPLY=true
ENABLE_ANALYTICS=true
RATE_LIMIT_APPLICATIONS_PER_DAY=50

---

## Project Structure

jobflow-ai/
├── src/
│   ├── app/                        # Next.js 14 App Router
│   │   ├── (auth)/                 # Auth pages (login, register, verify)
│   │   ├── (dashboard)/            # Protected dashboard routes
│   │   │   ├── dashboard/          # Main analytics dashboard
│   │   │   ├── jobs/               # Job listings & search
│   │   │   ├── applications/       # Application tracker
│   │   │   ├── cv/                 # CV upload & management
│   │   │   ├── settings/           # Account & billing settings
│   │   │   └── layout.tsx
│   │   ├── api/                    # API routes
│   │   │   ├── scraper/            # Scraping endpoints
│   │   │   ├── match/              # CV matching endpoint
│   │   │   ├── apply/              # Auto-apply endpoint
│   │   │   ├── analytics/          # Analytics data
│   │   │   └── webhooks/           # Stripe webhooks
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                # Landing page
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── dashboard/              # Dashboard-specific components
│   │   ├── jobs/                   # Job card, filters, list
│   │   ├── cv/                     # CV uploader, parser preview
│   │   ├── analytics/              # Charts, stats cards
│   │   └── ui/                     # Shared UI primitives
│   ├── lib/
│   │   ├── utils.ts                # Shared utilities
│   │   ├── db.ts                   # Prisma client
│   │   ├── redis.ts                # Redis/BullMQ client
│   │   ├── claude.ts               # Anthropic client wrapper
│   │   ├── scraper/
│   │   │   ├── linkedin.ts         # LinkedIn scraper
│   │   │   ├── indeed.ts           # Indeed scraper
│   │   │   └── queue.ts            # BullMQ job queue
│   │   └── stripe.ts               # Stripe helpers
│   ├── hooks/                      # Custom React hooks
│   ├── types/                      # TypeScript type definitions
│   └── middleware.ts               # Auth + rate limiting middleware
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── seed.ts                     # Seed data
├── public/
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── package.json

---

## Features Setup

### Job Board Scrapers

The scraper module uses Playwright for JavaScript-rendered pages with optional proxy rotation.

**Install Playwright browsers (first time only):**

pnpm playwright install chromium

**Configure scraping targets in `src/lib/scraper/config.ts`:**

The scrapers respect `robots.txt` and include randomized delays between requests. You can configure:

- Search keywords and locations
- Scrape frequency (default: every 30 minutes)
- Maximum results per run
- Filters (salary range, job type, remote/hybrid/onsite)

**Run the scraper manually:**

pnpm scraper:run --board=linkedin --query="software engineer" --location="Amsterdam"
pnpm scraper:run --board=indeed --query="frontend developer" --location="Remote"

**Start the background scraper queue:**

pnpm queue:worker

This starts a BullMQ worker that processes scheduled scrape jobs. Keep this running alongside your Next.js server in production.

---

### Claude AI Integration

CV-to-job matching uses Claude 3.5 Sonnet to produce a semantic match score and structured reasoning.

**Upload a CV:**

Navigate to **Dashboard → CV Manager → Upload CV**. Supported formats: PDF, DOCX, TXT (max 10MB).

The CV is parsed and stored as structured text. Claude analyzes:

- Skills alignment (hard and soft skills)
- Experience level match
- Industry/domain relevance
- Location and work-type compatibility
- Salary range fit (when available)

**Match score output:**

Each job receives a score from 0–100 with a breakdown:
- Overall fit score
- Skills match %
- Experience match %
- Top 3 reasons to apply
- Top 3 gaps to address
- Suggested CV tweaks for this specific role

**Customize the matching prompt in `.env.local`:**

CLAUDE_MATCH_SYSTEM_PROMPT=You are an expert recruiter...

Or edit `src/lib/claude.ts` directly to tune the matching logic.

---

### Application Form Filling

Auto-fill uses Playwright to interact with application forms on third-party sites.

**How it works:**

1. User selects a job and clicks **Auto Apply**
2. The system opens a headless browser session
3. Claude generates tailored cover letter content based on the CV and job description
4. Form fields are mapped and filled automatically
5. User reviews the filled form in a preview before submission
6. Application is logged to the tracker with timestamp and status

**Safety controls:**

- Forms are never submitted without explicit user confirmation (by default)
- Set `AUTO_SUBMIT=true` in `.env.local` to enable fully automated submission (Pro/Enterprise plans)
- Daily application limits enforced per plan (Starter: 10/day, Pro: 50/day, Enterprise: unlimited)

**Supported form types:**

- LinkedIn Easy Apply
- Indeed Quick Apply
- Workday ATS forms
- Greenhouse ATS forms
- Generic HTML forms (best-effort)

---

### Analytics Dashboard

The dashboard aggregates data per job board and displays:

- **Application funnel**: Scraped → Matched → Applied → Response → Interview → Offer
- **Match score distribution** histogram
- **Response rate** per job board
- **Applications over time** line chart
- **Top performing keywords** in your CV
- **Job board comparison** table

Data refreshes every 60 seconds via SWR polling. All charts use Recharts.

---

## Database Setup

This project uses **Prisma ORM** with PostgreSQL.

### Local PostgreSQL

Install PostgreSQL and create a database:

psql -U postgres
CREATE DATABASE jobflow;
CREATE USER jobflow_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE jobflow TO jobflow_user;
\q

Update `DATABASE_URL` in `.env.local`:

DATABASE_URL=postgresql://jobflow_user:your_password@localhost:5432/jobflow

### Run Migrations

pnpm db:generate     # Generate Prisma client from schema
pnpm db:migrate      # Apply migrations to database
pnpm db:seed         # Insert sample data (optional)

### Useful database commands

pnpm db:studio       # Open Prisma Studio (visual DB browser at localhost:5555)
pnpm db:reset        # Drop and recreate database (development only!)
pnpm db:push         # Push schema changes without migration (prototyping)

### Hosted options (recommended for production)

| Provider | Notes |
|----------|-------|
| [Supabase](https://supabase.com) | Free tier available, built-in auth |
| [Neon](https://neon.tech) | Serverless Postgres, generous free tier |
| [Railway](https://railway.app) | Simple deployment, good DX |
| [PlanetScale](https://planetscale.com) | MySQL-compatible, not Postgres |

---

## Authentication Setup

Authentication is handled by **NextAuth.js v5**.

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Google+ API**
4. Go to **Credentials → Create Credentials → OAuth 2.0 Client ID**
5. Set Authorized redirect URI to: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret to `.env.local`

### Email Magic Links (alternative)

Set up [Resend](https://resend.com) for passwordless email auth:

RESEND_API_KEY=re_your_key
EMAIL_FROM=auth@yourdomain.com

Configure your sending domain in the Resend dashboard and update DNS records.

### Session strategy

Sessions use JWT by default. To switch to database sessions (required for multi-device session management):

Update `src/lib/auth.ts`:

session: { strategy: 'database' }

And run `pnpm db:migrate` to create the NextAuth session tables.

---

## Running in Production

### Build

pnpm build
pnpm start

### Environment checklist before deploying

- [ ] Set `NODE_ENV=production`
- [ ] Set `NEXT_PUBLIC_APP_URL` to your production domain
- [ ] Set `NEXTAUTH_URL` to your production domain
- [ ] Rotate all API keys (use production keys, not test keys)
- [ ] Set Stripe to live mode keys
- [ ] Configure Stripe webhook endpoint in Stripe dashboard
- [ ] Set up Redis (Upstash recommended for serverless)
- [ ] Point `DATABASE_URL` to production database
- [ ] Enable SSL on database connection (add `?sslmode=require`)
- [ ] Configure CORS and CSP headers in `next.config.ts`

### Recommended deployment: Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your repo to GitHub
2. Import to Vercel
3. Add all environment variables in Vercel dashboard
4. Deploy

**Note:** The BullM