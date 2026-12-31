# Compounding Wins redesign: handoff for Claude Code

This replaces any earlier REDESIGN.md, including the four-direction one.

## 1. The job

Restyle the public pages of https://www.compoundingwins.com/ to match the mock-ups in `prototypes/`. It is an SEO consultant's site and blog. It should look sober, useful and quick to scan. Nothing flashy.

- `index.html`: homepage
- `guides.html`: blog index
- `guide.html`: article, showing every type of block a guide can hold
- `site.css`: shared tokens and styles

Open all three at 1280px and 390px before writing code. Match them closely, but build proper components from them and don't paste the HTML in.

In scope: homepage, services, case studies, blog, tools, consulting, about, FAQ, contact, book, legal pages, 404, share images.

Out of scope: any admin area, dashboards, login, API routes, databases and cron jobs. Don't open, restyle or refactor them. If they share global CSS with the public site, separate the styles so admin looks exactly as it does today.

## 2. Before you change anything

1. Work on a branch called `redesign`. Don't deploy.
2. Read the repo. List the framework, styling method, public routes, shared components and where content lives. From outside it looks like Next.js using the Sora font. Check rather than assume.
3. Save a baseline for every sitemap URL to `redesign/baseline.json`: status, title, meta description, canonical, robots, H1, H2s, JSON-LD, word count, internal links.
4. Show Matt a short plan. Ask when something is unclear instead of guessing.

## 3. What must not change

- URLs, titles, meta descriptions, canonicals, robots rules, sitemap and JSON-LD.
- Article, service, FAQ and legal text. Keep the full originals, including their headings.
- Google tags `G-TSQLNZGLTY` and `G-FMV0MBEGD1`, Reddit pixel `a2_iy2syc81ienf`, cookie consent, conversion events and any IDs they rely on.
- How the tools, forms and booking work. Restyle them only. Use the existing contact form's fields and handler, not the ones in the mock-up, unless Matt asks.
- Prices: £500 one-off audit, £1,500 a month.
- All text and links must be in the server-rendered HTML, including the dropdown menus.

New homepage copy in the mock-up is proposed. Use British English and sentence case. Never invent results, quotes, clients or credentials.

Ask Matt before launch:
- The site says "over 20 years" of experience. The mock-up leaves it out. What is the right figure? Use it everywhere, including meta descriptions and schema.
- The homepage H1 changes from "Grow your business with marketing that works" to "Digital marketing consultant in London", which matches the title tag. Is he happy with that?
- Does he have testimonials he can use? If so, add a plain quotes section after the hero, with full name, role and company. If not, leave it out.

## 4. Design

| Token | Value | Use |
|---|---|---|
| ink | #16201B | text, footer |
| soft | #48544D | secondary text |
| green | #0B7A45 | links, main button, last bar of the logo |
| dark green | #075232 | hover |
| line | #CFD6D1 | rules |
| tint | #EDF3EF | every other band |
| white | #FFFFFF | page |
| focus | #F0B400 | focus ring only |

Fonts, self-hosted from `prototypes/fonts/`: Barlow Condensed 600 and 700 for headings, Source Sans 3 for everything else. Both are open licence. Remove Sora from the public site.

Sizes: H1 clamp(42px, 5.6vw, 70px), H2 clamp(32px, 3.6vw, 44px), H3 25px, body 18px/1.55, article body 20px/1.6. Nothing under 15px. Content width 1180px, article column 680px.

The one motif: the four rising bars from the existing logo. They appear in the logo, beside homepage section headings and next to Matt's photo. Don't add them anywhere else on a page.

Structure comes from headings, thin rules and white space. Corners are 4px on buttons and fields, and square elsewhere. One solid button per section; the second action is a text link.

## 5. Page by page

- Header: sticky, white. Services, Guides and Tools open dropdowns. Under 940px, one Menu button. Dropdowns close on Escape, an outside click, or when another opens.
- Homepage: hero, guides, case studies, services and prices, tools, about beside contact.
- Blog index: every guide grouped by topic, with its tip count, and a filter box. Generate the list and counts from the content, not by hand.
- Article: see section 5a.
- Services index: the grouped list from the homepage, with every service linking to its own page. The mock-up links them all to /services because the individual URLs weren't collected. Keep paid media, content strategy, consulting and website monitoring reachable too.
- Service page: article layout, with the price table near the top.
- Case study: article layout. Results go in the ruled list under the intro.
- Tools index: the homepage tools list. Tool page: name, one line on what it does, then the tool, full width.
- About, FAQ, legal: article layout without the contents list. FAQ answers stay visible, not hidden in accordions.
- 404: one line, then links to guides, services and home.

Use the original `/matthew-boyle.png` for the photo. The mock-up's copy is a screenshot crop.

## 5a. Guide pages: keep every block

The 20 guides hold far more than text. On 31 December 2026 they had 497 tips, and every type of block below must appear in the new design with its content, links and behaviour intact. `prototypes/guide.html` shows each one. These are restyles of existing components, so change how they look and not the data behind them.

| Block | Found | New look |
|---|---|---|
| Intro link to the matching service | most guides | one line on tint |
| Contents, with sections | 20 guides | sticky sidebar over 900px, above the text below that. Sections open and close, with progress shown |
| Section heading and intro | 98 | H2 size, extra space above |
| Tip | 497 | rule, number in green beside the heading, no "TIP 6" label above |
| Mark as done | 497 | a real checkbox. Keep the existing saved progress working, including its storage keys |
| News | 60 | label left, then date, text and source link |
| Stats | 113 | label left, then text and its numbered sources. Keep [1], [2] where there are several |
| Tools | 272 | label left. Keep each logo at 20px, name, free or paid, price note, description and "Get it listed" link |
| Free tool | 80 | same, on tint, because it is Matt's own |
| Case study | 15 | same as News, linking to the case study |
| Image with caption | most guides | full column width, or 340px wide for phone screenshots. Square corners, 1px border. Keep alt text, captions and any click to enlarge |
| Image carousel | several guides | swipeable row with previous and next buttons |
| Video with chapters | Google Business Profile guide | poster, play button, title, YouTube link, chapter list that jumps to the time. Build it for any guide |
| Table | electrician, plumber and jewellery guides | ruled, scrolls sideways inside its own box on phones |
| Code with copy button | several guides | bordered box, wraps, keep the button |
| Author box and related guides | end of guides | photo, name, role, one button, then the list |

Rules:
- News, Stats, Tools, Free tool and Case study share one component, stacked in a ruled group under the tip. Keep the order they have now.
- The mock-up merges two tips to show a carousel and shortens some text. Don't copy that. Keep all original text, heading levels and `id` anchors, since other pages and Google link to them.
- Images come from Supabase storage. Keep the URLs, set width and height to stop layout shift, and lazy-load everything below the first screen.
- Before starting, list every block type the content model supports. If you find one that isn't in this table, style it to match and tell Matt.
- Case study, service and tool pages use the same blocks where they already have them.
- Check: count each block type per guide before and after. The numbers must match.

## 5b. HTML for search engines and AI crawlers

Many AI crawlers don't run JavaScript, so the first HTML response must hold everything.

- Render on the server or at build time: all text, tips, News, Stats, Tools, tables, code, captions, chapter titles and menus. Nothing is fetched or added after load. Closed sections in the contents list are still in the HTML.
- Use real tags: `header`, `nav` with a label, `main`, `article` round each guide, `section` for each part, `footer`, `time datetime`, `figure` and `figcaption`, `table` with `th`, `ol` for contents and chapters, `a href` for every link, `button` only for actions.
- One H1 per page, no skipped heading levels. Keep each guide's current heading levels and text. Style with classes, not by changing the level.
- Tip numbers and the words News, Stats, Tools, Free tool and Case study are real text, not CSS content or images.
- Every stat sits beside its source link in the HTML. Every news item has its date.
- Descriptive link text, and alt text kept as it is.
- The prototypes have no canonical, meta description or JSON-LD, because they are only mock-ups. Keep the live site's. Guides currently carry Organization, WebSite, Person, Article, BreadcrumbList and, where there is a video, VideoObject.
- Test by fetching each template with `curl` and with a Googlebot and a GPTBot user agent. Compare the text with the baseline, then validate the HTML and the structured data.

## 6. Don't add

These are why the current site looks generated:

- Cream or off-white page background
- Part of a headline in another colour
- Small spaced-out capitals above headings
- Rows of rounded cards with an icon in a coloured square
- Pill labels such as "CASE STUDY"
- A filled button next to an outlined button
- "→" on links
- Fade-in on scroll, cards that lift on hover
- Icon sets or emoji as decoration, gradients, glass or glow effects
- UI library components at their default look

## 7. Order of work

1. Tokens, fonts, header, footer, buttons, links, fields, article styles.
2. Homepage. Stop and show Matt screenshots at 1280 and 390.
3. One article, one service page, one case study, one tool. Show Matt again.
4. The remaining pages, then share images and 404.
5. Delete unused public components, fonts and styles.

Remove the black "Mock-up" strip. No new libraries. No dark mode.

## 8. Done means

- Every baseline URL has the same status, title, description, canonical, robots and JSON-LD. Only the homepage H1 differs. Any lost internal link is listed and explained.
- With JavaScript off, all text shows and all links work.
- No sideways scroll from 360px to 1920px.
- Text contrast at least 4.5:1, visible keyboard focus, 44px tap targets, a label on every field.
- Lighthouse mobile on home, an article and a tool: performance 90+, accessibility 100, SEO 100, layout shift under 0.1, and no score below today's.
- Block counts per guide match the baseline (section 5a).
- Tags, consent, forms, booking and every tool tested by hand on a preview link.
- Admin unchanged.

Give Matt a preview link, before and after screenshots of each template, and a list of open questions. He decides when it goes live.
