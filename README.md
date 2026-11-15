# Krio website

Marketing site for **Krio**, a software and AI studio with engineers in Kosovo and a sales team in Pennsylvania.
Live: https://krio-blue.vercel.app

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Resend (contact form) · d3-geo (hero globe) · Vercel (hosting).

## Getting started

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command                | What it does                                                    |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Local dev server with hot reload                                |
| `npm run build`        | Production build                                                |
| `npm start`            | Serve the production build                                      |
| `npm run typecheck`    | TypeScript check                                                |
| `npm run lint`         | ESLint (Next.js + React rules)                                  |
| `npm run format`       | Format every file with Prettier (also sorts Tailwind classes)   |
| `npm run format:check` | Check formatting without changing files                         |
| `npm run check`        | Type check, lint and format check in one go. Run before pushing |
| `npm run build:geo`    | Rebuild the globe map data (see "Map data and flags")           |

## Project structure

```
krio/
├─ src/
│  ├─ app/                    Routes (Next.js App Router)
│  │  ├─ page.tsx             Home page: lists the sections in order
│  │  ├─ about/ contact/ privacy/
│  │  ├─ services/[slug]/     One page per service, generated from src/content/services.ts
│  │  ├─ api/contact/         Contact form endpoint (validation, honeypot, rate limit, Resend)
│  │  ├─ layout.tsx           Fonts, metadata, header and footer
│  │  ├─ template.tsx         Soft fade between pages
│  │  ├─ globals.css          Theme colours, fonts and all animation keyframes
│  │  └─ sitemap.ts robots.ts manifest.ts opengraph-image.tsx twitter-image.tsx icon.svg
│  ├─ components/
│  │  ├─ ui/                  Building blocks: Section, SectionHeading, Eyebrow, buttonStyles, Placeholder
│  │  ├─ layout/              Header, Footer, page intro + closing band, "On this page" bar
│  │  ├─ sections/            Page sections: Hero, Services, Work, Process, Why, Team, Pricing, Contact, Locations
│  │  ├─ contact/             ContactForm (message composer) and ContactLinks
│  │  ├─ visuals/             HeroGlobe and the small animated service mocks
│  │  ├─ motion/              Reveal, Stage, TypeCycle, LiveClock
│  │  └─ brand/               Logo
│  ├─ content/                ALL site copy. Edit text here, not in components
│  │  ├─ site.ts              Navigation, hero and home page sections
│  │  ├─ services.ts          The four service pages
│  │  ├─ team.ts              Team members
│  │  ├─ types.ts             Shapes of the copy
│  │  └─ index.ts             Single import point: import { site } from "@/content"
│  ├─ hooks/use-motion.ts     useMotionAllowed (reduced motion) and useInView
│  └─ lib/                    Small helpers: placeholders, site URL, animation delay, OG font loader
├─ public/                    Static files: team photos, flags, globe map data, icons
├─ scripts/build-geo.mjs      Builds public/geo/globe.json from Natural Earth data
├─ assets/brand/              LinkedIn logo and banner, original logo PDF (not served by the site)
└─ .github/workflows/ci.yml   CI: type check, lint, format check, build on every PR and push to dev/main
```

Imports use the `@/` alias for `src/` (for example `@/components/ui`, `@/content`).

## Editing content

- **Text:** everything a visitor reads is in `src/content/`. Components only lay it out.
- **Team:** `src/content/team.ts`. Each person has `name`, `role`, `bio`, `location`, `skills` and `photo`. Photos go in `public/team/` (square, at least 480px). The first two (founders) always come first, Leana always last, everyone else is shuffled on each visit.
- **Services:** `src/content/services.ts`. Each entry becomes `/services/<slug>` and a row in "What we build".
- **Demos:** `site.work.demos`. Set `live: true` once a demo page exists; until then the card says "Coming soon".

### Placeholders

Copy written as `[SQUARE BRACKETS]` is a fact that is still missing. Locally it shows with a yellow highlight. On a deployment it is hidden, unless `NEXT_PUBLIC_SHOW_PLACEHOLDERS=1` is set (it currently is, while the site is in development). Never replace a placeholder with an invented fact.

Still open:

| Placeholder                                                     | Where                                         |
| --------------------------------------------------------------- | --------------------------------------------- |
| `[sales@DOMAIN]`                                                | `src/content/site.ts` → `contact.email`       |
| `[US PHONE NUMBER]`                                             | `src/content/site.ts` → `contact.phone`       |
| `[CALENDAR BOOKING LINK]`                                       | `src/content/site.ts` → `contact.calendarUrl` |
| `[CONFIRM: typical app / AI assistant / automation build time]` | `src/content/services.ts` → `timeline`        |

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable                        | What it is                                                                                                                       |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | Public URL, e.g. `https://hellokrio.com`. Used for SEO tags, sitemap, robots and the social image.                               |
| `RESEND_API_KEY`                | API key from resend.com.                                                                                                         |
| `CONTACT_TO_EMAIL`              | Inbox that receives form messages (planned: `sales@`).                                                                           |
| `CONTACT_FROM_EMAIL`            | Sender on a domain verified in Resend, e.g. `Krio <website@yourdomain>`. For local tests: `Krio <onboarding@resend.dev>`.        |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `1` shows the `[PLACEHOLDER]` highlights on a deployment. **On in Vercel during development.** Delete it before showing clients. |

Without the Resend variables the form shows a "not set up yet" message instead of sending.

## Git flow and deploying

- **`main`** is production and is protected: changes arrive by pull request, and CI must pass. Every merge deploys to Vercel automatically.
- **`dev`** is where work happens. Work is checked on localhost first and shipped only when it is approved.
- Shipping: run `npm run check` → commit on `dev` → push → open a PR from `dev` into `main` → wait for CI → merge.
- For bigger pieces of work, use `feature/<name>` branches off `dev`; urgent live fixes use `hotfix/<name>` off `main`.

Vercel project: `krio` (team `erjonpeci4-3908s-projects`). Environment variables are under Settings → Environment Variables. A custom domain goes under Settings → Domains.

## How things work

- **Motion:** keyframes live in `src/app/globals.css`. `<Stage>` starts a scene when it scrolls into view; inside it, elements with `m-rise`, `m-pop`, `m-grow-x`, `m-grow-y`, `m-draw`, `m-flash` or `m-strike` play once, delayed with `style={d(ms)}` from `src/lib/anim.ts`. `<Reveal>` fades a block in on scroll, with a fallback so content can never stay hidden. Visitors who prefer reduced motion see every animation in its end state.
- **Hero globe:** `src/components/visuals/HeroGlobe.tsx`. Plays the Pennsylvania → Kosovo journey once per visit (with a close-up on Kosovo), then settles into a calm view with a travelling dot. Labels are in `site.hero.globe`.
- **Contact form:** `src/components/contact/ContactForm.tsx` composes the message from the visitor's choices (editable), and `src/app/api/contact/route.ts` validates it, filters bots with a honeypot, rate-limits (5 per IP per 10 minutes, per server instance) and sends it with Resend.
- **Analytics:** none installed. There is a marked spot in `src/app/layout.tsx` (search `ANALYTICS`).

## Map data, flags and brand files

- `public/geo/globe.json` is built by `npm run build:geo` (see the top of `scripts/build-geo.mjs`) from Natural Earth data (public domain) via the `world-atlas` and `us-atlas` packages.
- `public/flags/us.svg` and `public/flags/xk.svg` come from [flag-icons](https://github.com/lipis/flag-icons) (MIT licence).
- `assets/brand/` holds the LinkedIn logo and banner and the original logo artwork. These are for uploading elsewhere and are not part of the site.

## Ground rules for the copy

- No invented clients, logos, testimonials, numbers or people. Demos are labelled as demos, sample data as samples.
- Don't over-promise: prices are "from" amounts, AI usage costs depend on volume, and the written quote is what counts.
