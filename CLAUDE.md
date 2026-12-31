# Matthew Boyle — Claude Instructions

## What this project is

This site is Matthew Boyle's personal digital marketing agency, blog, and tools platform — think a Neil Patel–style personal brand site (headline: consulting, services, free guides, and tools), not a standalone SaaS product.

It started life as **BadgerAlerts**, an AI-powered digital marketing monitoring SaaS (a tool that watches a user's website and fires alerts across SEO, social, competitors, content, and paid media). That product didn't take off as a standalone SaaS, so as of August 2026 it was pivoted into Matthew's agency site. The original monitoring tool still exists and works — it now lives under **`/tools`** as one offering of the agency ("Website Monitoring Tool"), rather than being the whole site. In October 2026 the site moved to **`compoundingwins.com`** (canonical: `https://www.compoundingwins.com`) and all BadgerAlerts branding became **Compounding Wins**. `badgeralerts.live` 308-redirects to the new domain via `next.config.ts`. The database `site` key for guides is still `"badgeralerts"` (see `lib/sites.ts`) — that's intentional, don't rename it.

Header nav: **Services / Guides / Tools** (dropdowns), **Case studies / About**, plus a "Book a call" button (`/book`) in the top right.

The full original project plan is saved at `prototype/projectplan.pdf` (describes the pre-pivot SaaS build — still useful background on how `/tools`, `/admin`, and the alert-scheduling system work).

## Shared data & components

- **Footer links** — stored once in `lib/footer-links.ts`. `components/Footer.tsx` (public site) uses `siteFooterLinks` and `components/DashboardFooter.tsx` (dashboard) uses `footerLinks`. To add/change/remove a footer link, **only edit `lib/footer-links.ts`** — never edit the footer components directly for link changes.
- **Sitemap lastmod dates — bump them in the same commit as the change.** Code-built pages keep their "last changed" date by hand, and the sitemap (`app/sitemap.ts`) gives it to Google. Whenever a change alters what a visitor reads or uses on one of these pages, set its date to today:
  - A tool (`app/tools/<slug>`, `components/tools/<slug>`) → that tool's `updated` in `lib/tools.ts`. A new tool gets today's date.
  - Matthew's profile (`lib/team.ts` intro, bios, experience) → `updated` on that person in `lib/team.ts`.
  - A case study (`lib/case-studies.ts`, page at `/case-studies/<id>`) → `updated` on that case study. A new one gets today's date.
  - Homepage, about, contact, services, case studies list, tools, consulting, FAQ or blog index → the matching key in `PAGE_UPDATED` in `app/sitemap.ts`.
  - Copy that appears on many pages (e.g. a site-wide wording change) → bump every affected date.
  - **Don't bump** for invisible changes (code comments, refactors, styling-only tweaks, bug fixes with no visible change). Google only trusts lastmod when it's accurate, so a false date does more harm than none. Never use `new Date()` in the sitemap.
  - Service pages (`/services/[slug]`) need nothing: their content lives in the `service_pages` table (edited in `/admin/services`) and a database trigger (`supabase/migrations/021_service_pages.sql`) sets `updated_at` when visible content changes. Bump `PAGE_UPDATED.services` only when the `/services` list page's own copy changes.
  - Blog guides need nothing: database triggers (`supabase/migrations/016_guide_updated_at_triggers.sql`) set `guides.updated_at` whenever the guide, a published tip, a section or a tip's links really change. Never set `updated_at` by hand in app code: it would make unchanged saves look like edits.
  - Mention which dates were bumped in the summary to the user.

## Tech stack (agreed)

- **Framework:** Next.js (App Router) + React + Tailwind CSS
- **Database, Auth & Storage:** Supabase (PostgreSQL + Auth + Storage buckets)
- **Email:** Resend (event-triggered emails, simple Next.js integration)
- **Admin panel:** Protected `/admin` route built inside Next.js (no separate CMS needed)

## The 4 main sections of the `/tools` monitoring product

These describe the original BadgerAlerts SaaS mechanics, which still run under `/tools`, `/admin`, `/dashboard`, `/signup`, and `/login`.

### 1.0 — Registering a user

- Landing page has a signup form: website URL, full name, email, password
- URL must be valid (accepts with or without www, rejects malformed)
- On submit: user stored in Supabase Auth + `users` table
- Confirmation email sent — user must verify before they are active
- Unconfirmed users are hidden/excluded
- Duplicate emails and duplicate websites are blocked

### 2.0 — Creating posts (alerts) in the backend

- Admin creates alerts ("posts") via a protected `/admin` page
- Each alert has: title, description, images (stored in Supabase Storage)
- Alerts stored in a `posts` table in Supabase
- "Posts" = "Alerts" — same thing, used interchangeably

### 3.0 — Assigning & scheduling posts to users

- Admin views users and assigns posts to specific users
- Each assignment has a checkbox + date/time selector (GMT)
- Posts go live and appear in the user's dashboard at the scheduled time
- Stored in a `user_posts` join table (links users to posts with a scheduled date)

### 4.0 — Notifying the user via email

- When a scheduled post goes live, user receives an email via Resend
- Email subject = post title
- Email body = post title + CTA button to login and read
- Email design matches the site brand
- Users can unsubscribe from all emails
- Users can manage settings and delete their account from the dashboard

## Responsive design — ALWAYS REQUIRED

Every page and component must work on mobile, tablet, and desktop. This is not optional — always build mobile-first. When working on any UI:
- Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`) throughout
- Mobile is the default, desktop is the enhancement
- Test mentally at 375px (mobile), 768px (tablet), 1280px (desktop)
- Sidebars must collapse or hide on mobile
- Text sizes, spacing, and layouts must adapt at breakpoints
- Never leave a page that breaks or looks broken on small screens

## Design system

**Two designs live side by side.** The public site uses the December 2026 redesign; admin, dashboard, login & signup keep the older Sora design. Public styles are all scoped to `.site`, so neither can affect the other. The brief is in `redesign/REDESIGN.md`.

Public site:
- Voice: Matthew speaking, always "I", never "we" ("we" is only for him & a client together). Experience is always "20 years", never "over 20 years". No testimonials.
- Styles: `app/site.css` only. Wrap pages in `components/site/Page.tsx`, start them with `PageHead`, & use the other shared pieces in `components/site/`.
- A tip's text is `components/site/TipText.tsx` on the public site; the admin preview is `components/MarkdownContent.tsx`. Tools share their classes in `components/tools/ui.ts`.
- Fonts, self-hosted from `app/fonts`: Barlow Condensed 600/700 for headings, Source Sans 3 for everything else. Nothing under 15px.
- Colours: ink `#16201B`, soft `#48544D` (secondary text), green `#0B7A45` (links, buttons), dark green `#075232` (hover), line `#CFD6D1`, tint `#EDF3EF` (alternate bands), white page. `#F0B400` is for the focus ring only.
- Structure comes from headings, thin rules & white space. 4px corners on buttons & fields, square elsewhere. One solid button (`site-btn`) per section; a second action is a text link.
- The four rising bars (`components/site/Bars.tsx`) appear in the logo, beside homepage section headings & next to Matthew's photo. Nowhere else.
- Don't add: cream backgrounds, coloured words in headlines, small capitals above headings, icon cards, pill labels, outlined buttons beside filled ones, "→" on links, scroll or hover animation, gradients, shadows, emoji.
- Header menus, short names & grouping of guides/services: `lib/site-groups.ts`. Tool short names: `lib/tools.ts`. Public footer: `siteFooterLinks` in `lib/footer-links.ts`.

Admin, dashboard, login & signup:
- Sora, `components/Logo.tsx`, tokens in `app/globals.css`, `btn-light` / `btn-dark`. Leave as they are.

Both: every text/background pair must pass WCAG AA (4.5:1 body, 3:1 large). Icons: `app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`.

## How to work with this user

- Beginner coder — strong digital marketing background, comfortable with HTML, some CSS, learning JavaScript
- Uses **PowerShell** as the terminal — never use `&&` to chain commands, always give them as separate commands
- Break all instructions down as 1.1, 1.2, 1.3 etc matching the section number
- One section at a time — don't overload
- Explain the _why_ behind decisions, not just the code
- Offer suggestions and flag potential issues proactively
- **Coach on commercial best practices** — this project is intended to ship commercially. When making architectural decisions (e.g. shared data files, component structure), briefly explain *why* it's the right approach for a real product, not just that it works. Help the user build good habits.

## Security — CRITICAL, DO NOT SKIP

The user does not have a deep security background. This means **I must proactively flag every security consideration** before we take any action — not after, not when asked. If a step has a security implication, stop and explain it first.

This includes but is not limited to:
- **Row Level Security (RLS)** — must be enabled on every Supabase table, every time, no exceptions
- Authentication — always use Supabase Auth, never roll custom auth
- Environment variables — API keys must never be hardcoded, always use .env.local
- Input validation — validate all user inputs on the server, not just the client
- Duplicate prevention — emails and websites must be unique in the database
- Unconfirmed users — must be excluded from all data access until email is verified
- Admin routes — must be protected and never accessible to regular users

**If I ever proceed through a security-relevant step without flagging it first, the user should call it out and I must update this file immediately.**
