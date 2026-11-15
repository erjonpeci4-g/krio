# Krio website

Marketing site for Krio, a software and AI studio (Kosovo to Pennsylvania).
Next.js (App Router) + TypeScript + Tailwind CSS. Static except for the contact form, which emails through Resend.

## Run locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts: `npm run build` (production build, also type-checks), `npm start` (serve the build), `npm run typecheck`.

## Git flow

We use Git flow. Never commit straight to `main`.

- **`main`**: production only. Every push to `main` deploys the live site automatically through Vercel.
- **`dev`**: all development happens here. It is the base for new work.
- **`feature/<name>`**: one branch per feature, created from `dev`. Open a pull request back into `dev` when done.
- **`bugfix/<name>`**: non-urgent fixes, created from `dev` and merged back into `dev`.
- **`release/<version>`**: created from `dev` when it is ready to ship. Only final checks and small fixes go here. Merge into `main`, tag the version (e.g. `v1.0.0`), then merge back into `dev`.
- **`hotfix/<name>`**: urgent fixes to the live site, created from `main`. Merge into `main` (this deploys it), tag it, then merge into `dev` too.

Rules:

- All merges go through pull requests.
- The CI check (`npm run build`) must pass before a merge.
- Branch names are lowercase with hyphens, e.g. `feature/contact-form`.
- Delete a branch after it is merged.

## Edit the text

All copy, services, demos, team, pricing, FAQ and contact details live in **`content/site.ts`**. Change text there; you don't need to touch components.

- Anything in `[SQUARE BRACKETS]` is a placeholder. While developing (`npm run dev`) it shows with a yellow highlight. On the live site anything still holding a placeholder is hidden, so clients never see it. To check placeholders on a deployment, set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=1`.
- Team: each person in `team.members` takes `name`, `role`, `bio`, `location`, `skills` and `photo`. Put photos in `public/team/` (square, at least 480px) and set `photo: "/team/name.jpg"`. Without a photo the card shows initials. On the live site only people with a real name appear, and the "Choose a person" picker shows once there are two or more.
- Demos: when a demo page exists, set `live: true` on it. The card then links to `/demos/<slug>`. (The demo pages themselves are phase 2 and not built yet.)

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | What it is |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, e.g. `https://krio.studio`. Used for SEO tags, sitemap, robots and the social image. |
| `RESEND_API_KEY` | API key from resend.com. |
| `CONTACT_TO_EMAIL` | Inbox that receives form messages. |
| `CONTACT_FROM_EMAIL` | Sender, on a domain verified in Resend, e.g. `Krio <website@krio.studio>`. For local tests: `Krio <onboarding@resend.dev>`. |
| `NEXT_PUBLIC_SHOW_PLACEHOLDERS` | `1` shows the yellow `[PLACEHOLDER]` highlights on a deployment. **Currently on in Vercel (production and preview) during development.** Delete it in Vercel and redeploy before showing the site to clients. |

Without the Resend variables the form shows a "not set up yet" error instead of sending.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project**, import the repo. Framework is detected as Next.js; keep the defaults.
3. Add the four environment variables above under **Settings → Environment Variables**.
4. Deploy. Then add your domain under **Settings → Domains** and point DNS as Vercel shows.
5. In Resend, verify the same domain (DNS records) so `CONTACT_FROM_EMAIL` can send.

## Analytics

None is installed. There is a marked spot in `app/layout.tsx` (search for `ANALYTICS`) for a privacy-friendly script once you choose one.

## Contact form protection

- Hidden honeypot field: bots that fill it get a fake "ok" and nothing is sent.
- Rate limit: 5 messages per IP per 10 minutes. It is kept in server memory, so on Vercel each instance has its own count. Good enough to slow bots; add Upstash or Vercel KV if spam becomes a problem.

## Placeholders still in the site

| Placeholder | Where it lives | Shown on |
|---|---|---|
| `[hello@DOMAIN]` | `content/site.ts` → `contact.email` | Contact section and page, footer, privacy and careers pages |
| `[US PHONE NUMBER]` | `content/site.ts` → `contact.phone` | Contact section, footer |
| `[CALENDAR BOOKING LINK]` | `content/site.ts` → `contact.calendarUrl` | Contact section (becomes a button once set) |
| `[LINKEDIN COMPANY PAGE URL]` | `content/site.ts` → `contact.linkedinUrl` | Footer |
| `[LEGAL ENTITY NAME]` | `content/site.ts` → `legalEntity` | Footer copyright, privacy page |
| `[CONFIRM: typical website build time, e.g. 1 to 2 weeks]` | `content/site.ts` → `process.steps[2].note` | How it works, step 3 |
| `[SALES LEAD NAME]`, `[TEAM MEMBER NAME]` ×2, `[ROLE]` ×2, `[ONE-LINE BIO]` ×4 | `content/site.ts` → `team.members` | Team section |
| `[CONFIRM: all prices with the owner before launch]` | `content/site.ts` → `pricing.note` | Pricing section |
| `[CONFIRM: e.g. 50% to start, 50% at launch]` | `content/site.ts` → `terms.items` (Payments) | Pricing section, "The terms" |
| `[CONFIRM]` (code ownership) | `content/site.ts` → `terms.items` (You own the code) | Pricing section, "The terms" |
| `[CONFIRM: typical start time]` | `content/site.ts` → `terms.items` (Start time) | Pricing section, "The terms" |
| `[LEGAL ENTITY NAME]` (contract) | `content/site.ts` → `terms.items` (Contract) | Pricing section, "The terms" |
| `[CONFIRM: typical ... build time]` ×4 | `content/site.ts` → `servicePages[].timeline` | Each service page |
| `[CONFIRM: open roles ...]` | `content/site.ts` → `careers.openRoles` | Careers page |
| `[SALES LEAD NAME]`, `[CONFIRM: reply time ...]` | `content/site.ts` → `contactPage.firstContact` | Contact page |
| `[DATE]` (last updated) | `app/privacy/page.tsx` | Privacy page |
| `https://[DOMAIN]` | `.env.example` → `NEXT_PUBLIC_SITE_URL` | Not on the page; set it in Vercel |

## Decisions not covered by the brief

- **White theme.** The owner asked for a white site instead of the dark one in the brief. Background is white with light grey (`#F4F5F7`) alternate sections, near-black text, and the logo blue `#2F6BFF` for the ring, buttons and highlights. The social image is white too. The favicon keeps the brief's blue ring on a near-black square.
- **Darker blue for small text.** `#2F6BFF` on white is exactly 4.5:1 contrast and fails on the light grey, so small blue text (links, labels, icons) uses `#2457E6`. Buttons and the logo use the real brand blue.
- **Section labels** ("What we build", "Work", "How it works", "Why Krio", "Team", "Pricing", "FAQ", "Contact") and the FAQ heading "Questions" were added for structure.
- **Budget options** in the form: Under $5,000 / $5,000 to $10,000 / $10,000 to $25,000 / $25,000+ / Not sure yet. Edit in `contactSection.budgets`.
- **Form messages:** success "Thanks. We got your message and will get back to you soon." Error text is in `contactSection.error`. No reply time is promised.
- **The Pricing section** repeats the "Book a call" button under the cards.
- **Placeholder team members** show a generic person icon instead of initials, so no fake initials appear.
- **Privacy page** wording is a plain starting draft, not legal advice. Have it checked once the legal entity exists.
- **Lighthouse** was not run during the build. Run it on the deployed site (Chrome DevTools → Lighthouse → Mobile) to confirm the 90+ target.
- **Pages added after comparing with twinalps.com:** one page per service (`/services/websites`, `/apps`, `/ai-assistants`, `/automation`), `/about`, `/careers`, `/contact`, plus "Where we are" and "Working with us" sections on the home page. Their sample shortlist, day rates and engineer profiles were left out: they fit a staffing business, not fixed-price projects, and profiles must be real people.
- **Service page copy** (what you get, who it's for, tools) was written for this site from the brief's services. The tool lists (`servicePages[].tools`) are sensible defaults; change them to what the team actually uses.
- **Payments, code ownership and start time** moved from the FAQ into "Working with us", so they are not stated twice. The FAQ gained "Do I need to be technical?".
- **"Book a call"** in the header and hero now opens `/contact`.
- **Menus open on click**, not hover, so they work the same with a mouse, touch, and keyboard.

## Motion

The site animates as you scroll, inspired by twinalps.com but built from Krio's own brand (the ring).

- **Where it lives:** keyframes and the pause rules are in `app/globals.css` (section "Motion"). Hooks are in `lib/motion.ts`. `<Stage>` (`components/motion/Stage.tsx`) starts a scene when it scrolls into view. Inside it, elements with `m-rise`, `m-pop`, `m-grow-x`, `m-grow-y`, `m-draw`, `m-flash` or `m-strike` play once, delayed by `style={d(ms)}` from `lib/anim.ts`.
- **Scenes:** typing hero headline and the hero globe (`HeroGlobe`: plays Pennsylvania → Kosovo once per visit with a close-up on Kosovo, then settles into a view with both places and a travelling dot), service tabs with animated mocks (`components/mocks/Mocks.tsx`), process story with a sample project, demo card previews, live Pristina / New Jersey clocks, "What changes" strike-throughs on service pages, and the contact form that writes its own message.
- **Off switch:** the "Pause motion" button (saved in the visitor's browser) and the system "reduce motion" setting both jump every animation to its finished state.
- **Sample data:** every mock is marked as sample or example (e.g. "Sample Clinic", `sample-clinic.example`). Replace with real work once it exists; never with invented clients.
- **Compact home page (7 sections):** Hero, What we build (tabs), Work, How it works, Why Krio (with the live clocks), Pricing (with terms and questions), Contact. The duplicate services list, the separate "Where we are", "Working with us" and FAQ sections were merged in; the team lives on the About page until real profiles exist. Service pages are four sections: What changes, What you get (with who it's for and tools), How it works (a one-line strip) with other services, and the closing call to action.

## Map data and flags

- `public/geo/globe.json` is built by `scripts/build-geo.mjs` from Natural Earth data (public domain) via the `world-atlas` and `us-atlas` packages. Instructions are at the top of the script.
- `public/flags/us.svg` and `public/flags/xk.svg` come from [flag-icons](https://github.com/lipis/flag-icons) (MIT licence).
- Globe labels ("Sales team", "Your build team") are in `content/site.ts` → `hero.globe`.
