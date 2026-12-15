-- Services: editable service pages (/services/[slug]), one row per page.
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query)
--
-- Service pages used to be generated from code for every guide. They're now built one at a time and
-- every word is edited in /admin/services: hero, intro, the list of services (each with a summary,
-- bullets and a graphic), the "good to know" note, pricing, and the meta tags. The first page,
-- Google Maps marketing, is added at the bottom.
--
-- Security:
-- - RLS is on. Anyone can read a PUBLISHED page (they're public web pages). There are no insert,
--   update or delete policies, so only the service role key, used by the admin pages after they
--   check the user is an admin, can write. Drafts can't be read through the public API.
-- - Check constraints cap every text field's length and make sure the lists are JSON arrays, so
--   nothing huge or malformed can be stored. The admin also validates everything on the server.
-- - The slug can only be lowercase letters, numbers and single hyphens, so it's safe in a URL.

create table if not exists service_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  guide_id uuid references guides(id) on delete set null,
  published boolean not null default false,

  service_name text not null check (char_length(service_name) <= 80),       -- mid-sentence, e.g. "Google Maps marketing"
  summary text check (char_length(summary) <= 400),                         -- card on /services
  meta_title text check (char_length(meta_title) <= 120),
  meta_description text check (char_length(meta_description) <= 320),

  hero_title text not null check (char_length(hero_title) <= 200),
  hero_intro text check (char_length(hero_intro) <= 3000),
  intro_text text check (char_length(intro_text) <= 3000),

  services_heading text check (char_length(services_heading) <= 200),
  services_intro text check (char_length(services_intro) <= 1500),
  services jsonb not null default '[]'::jsonb check (jsonb_typeof(services) = 'array'),

  note_title text check (char_length(note_title) <= 200),
  note_text text check (char_length(note_text) <= 1500),

  pricing_heading text check (char_length(pricing_heading) <= 200),
  pricing_intro text check (char_length(pricing_intro) <= 1500),
  audit_price text check (char_length(audit_price) <= 30),
  monthly_price text check (char_length(monthly_price) <= 30),
  pricing_features jsonb not null default '[]'::jsonb check (jsonb_typeof(pricing_features) = 'array'),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists service_pages_guide_id_idx on service_pages(guide_id);

alter table service_pages enable row level security;

drop policy if exists "Public can read published service pages" on service_pages;
create policy "Public can read published service pages"
  on service_pages for select
  using (published = true);

-- updated_at is the sitemap lastmod, so it only moves when something a visitor reads changes.
-- Meta tags aren't on the page, so they don't count (same rule as guides, migration 020).
create or replace function service_pages_set_updated_at() returns trigger
language plpgsql set search_path = public as $$
begin
  if (to_jsonb(new) - 'updated_at' - 'meta_title' - 'meta_description')
     is distinct from
     (to_jsonb(old) - 'updated_at' - 'meta_title' - 'meta_description') then
    new.updated_at := now();
  end if;
  return new;
end $$;

drop trigger if exists service_pages_set_updated_at on service_pages;
create trigger service_pages_set_updated_at before update on service_pages
  for each row execute function service_pages_set_updated_at();

-- The first page: Google Maps marketing, linked to the Google Business Profile guide.
-- {guide} in the hero intro is swapped for the linked guide's address when the page is shown.
insert into service_pages (
  slug, guide_id, published, service_name, summary, meta_title, meta_description,
  hero_title, hero_intro, intro_text, services_heading, services_intro, services,
  note_title, note_text, pricing_heading, pricing_intro, audit_price, monthly_price, pricing_features
)
select
  'google-maps-marketing',
  (select id from guides where site = 'badgeralerts' and slug = 'google-business-profile-maps-marketing'),
  true,
  'Google Maps marketing',
  'Strategy, advice & monthly reporting to help local businesses get into the map pack, from Google Business Profile audits to review strategy.',
  'Google Maps marketing services & consultant | Compounding Wins',
  'Google Maps marketing advice from consultant Matthew Boyle: profile audits, review strategy & monthly reporting, as a one-off audit or monthly support.',
  'Google Maps marketing expert, agency & consultant services',
  E'Looking to hire a Google Maps marketing expert? I''m Matthew Boyle, a Google Maps marketing consultant offering agency-quality Google Maps marketing services without the agency overheads. I help local businesses get into the map pack with clear advice on their Google Business Profile, Google Posts & reviews, backed by monthly reporting.\n\nPrefer to do it yourself? My free [Google Maps marketing guide]({guide}) walks through the same techniques I use with clients, tip by tip.',
  'Compounding Wins is a marketing agency offering bespoke Google Business Profile marketing services, so your local business can improve its visibility & presence on Google Maps & other map apps. Matthew Boyle, an independent consultant & expert, offers specialised strategies focused on optimisation.',
  'Google Maps marketing services',
  'Every service is strategy, advice & reporting. I show you exactly what to change & why, & you or your team make the changes.',
  $json$[
    {"anchor": "monthly-reporting", "graphic": "performance-report",
     "title": "Monthly Google Business Profile reporting",
     "summary": "I monitor how your Google Business Profile performs every month & turn the numbers into insights that help you grow.",
     "bullets": ["A monthly report on views, calls, website clicks, direction requests & bookings", "The search terms people use to find you, & how they change over time", "Actionable advice on what's working, what isn't & what to try next"]},
    {"anchor": "profile-audit", "graphic": "profile-checklist",
     "title": "Google Business Profile audit & optimisation plan",
     "summary": "A field-by-field review of your listing against Google's guidelines & your top competitors, with a prioritised plan to follow.",
     "bullets": ["Checks on your categories, services, prices, attributes, hours & address settings", "Advice on adding booking, WhatsApp & Messenger options so customers can reach you their way", "A prioritised to-do list to help you appear in Google Maps search & its discovery carousels"]},
    {"anchor": "photo-video-strategy", "graphic": "photo-grid",
     "title": "Photo & video strategy",
     "summary": "Advice on the photos & videos that make your listing stand out & help Google understand what you offer.",
     "bullets": ["A shot list tailored to your business, from your team at work to your premises", "Guidance on video clips, how often to upload & what to avoid", "A review of your current photos & the ones customers upload"]},
    {"anchor": "review-strategy", "graphic": "review-stars",
     "title": "Review generation strategy",
     "summary": "A plan for earning a steady flow of detailed, recent reviews, within Google's rules.",
     "bullets": ["When & how to ask, from your very first reviews to your regular customers", "Review link, QR code & message templates for email, text & WhatsApp", "Guidance on staying compliant, with no fake or incentivised reviews"]},
    {"anchor": "review-replies", "graphic": "review-reply",
     "title": "Review replies & reputation advice",
     "summary": "Guidance on replying to reviews & learning from what your customers tell you.",
     "bullets": ["Reply guidelines & templates for positive & negative reviews", "Monthly themes from your reviews, & which complaints are worth acting on", "Advice on showing your real Google reviews on your website"]},
    {"anchor": "posts-offers", "graphic": "posts-calendar",
     "title": "Google Posts & offers planning",
     "summary": "A simple monthly plan for Google Posts & offers that keeps your profile active & gives people a reason to visit.",
     "bullets": ["A content calendar of updates, offers & events for your team to publish", "Advice on offer titles, dates, voucher codes & terms", "Monthly checks on which posts lead to calls, clicks & visits"]},
    {"anchor": "restaurants", "graphic": "menu-card",
     "title": "Restaurant & hospitality profile strategy",
     "summary": "Specialist advice for restaurants, cafes & bars on turning Google Maps searches into bookings & orders.",
     "bullets": ["Menu & dish photo advice, so you show up when people search for a dish", "Guidance on setting up Book a table & Order online buttons", "A comparison of your listing with nearby competitors"]},
    {"anchor": "citations-directories", "graphic": "map-apps",
     "title": "Citations, directories & other map apps",
     "summary": "An audit of where your business appears online beyond Google, with a plan to fill the gaps.",
     "bullets": ["A check of your name, address & phone number across directories & citation sites", "Advice on Apple Maps, Bing Maps, Yelp & the directories that matter in your industry", "A list of local backlink opportunities worth chasing"]},
    {"anchor": "sponsored-listings", "graphic": "sponsored-pin",
     "title": "Sponsored Google Maps listings advice",
     "summary": "Strategic advice on whether Google Maps ads are right for you, & how to get the most from them.",
     "bullets": ["A recommendation on budget, locations & searches to target", "A review of your Google Ads account & local campaign settings", "Monthly checks on your cost per call, direction request & visit"]},
    {"anchor": "competitor-monitoring", "graphic": "rank-grid",
     "title": "Competitor & spam monitoring",
     "summary": "I keep an eye on the businesses competing with you in the map pack, including any that break Google's rules.",
     "bullets": ["Map pack ranking checks for your most important searches", "Alerts on competitors using fake addresses or keyword-stuffed names", "Step-by-step guidance on reporting spam listings to Google"]}
  ]$json$::jsonb,
  'Good to know: Google Maps takes time',
  'Results on Google Maps don''t come overnight. Most businesses see steady progress over several months of consistent work, which is why my monthly service focuses on regular reporting & advice rather than quick fixes.',
  'What a Google Maps marketing expert or agency costs',
  'The cost of a Google Maps marketing expert who provides consultancy & agency services can depend on the scope of the project & what exactly is needed. Below I have listed the prices I charge for the service. If you wish to have more information then [contact me](/contact).',
  '£500',
  '£1,500',
  $json$[
    {"label": "Google Business Profile audit", "audit": true, "monthly": true},
    {"label": "Map pack ranking check for your key searches", "audit": true, "monthly": true},
    {"label": "Competitor profile comparison", "audit": true, "monthly": true},
    {"label": "Prioritised optimisation plan", "audit": true, "monthly": true},
    {"label": "Monthly Google Business Profile report", "audit": false, "monthly": true},
    {"label": "Google Posts & offers plan", "audit": false, "monthly": true},
    {"label": "Review strategy & reply templates", "audit": false, "monthly": true},
    {"label": "Monthly strategy call", "audit": false, "monthly": true}
  ]$json$::jsonb
where not exists (select 1 from service_pages where slug = 'google-maps-marketing');
