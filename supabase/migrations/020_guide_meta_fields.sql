-- Blog: editable meta title & meta description for each guide.
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query)
--
-- Until now the meta tags lived in code (lib/guide-meta.ts), so changing one needed a developer.
-- They now live on the guide and are edited in /admin/blog/<id>/edit. Left blank, a guide falls
-- back to its title & description, as before.
--
-- Security: new columns on an existing table, so the existing RLS policies cover them (anyone can
-- read a published guide, only the service role used by the admin pages can write). Meta tags are
-- public anyway: they're in every page's <head>. The check constraints cap the length so nothing
-- huge can be stored; the admin form also checks this on the server.

alter table guides add column if not exists meta_title text;
alter table guides add column if not exists meta_description text;

alter table guides drop constraint if exists guides_meta_title_length;
alter table guides add constraint guides_meta_title_length
  check (meta_title is null or char_length(meta_title) <= 120);
alter table guides drop constraint if exists guides_meta_description_length;
alter table guides add constraint guides_meta_description_length
  check (meta_description is null or char_length(meta_description) <= 320);

-- Meta tags aren't something a reader sees on the page, so editing them mustn't move the guide's
-- "Last updated" date. (Replaces the function from migration 017, now also ignoring the meta
-- columns.) This must run before the backfill below, or the backfill would bump every guide's
-- updated_at (the mistake migration 018 had to undo).
create or replace function guides_set_updated_at() returns trigger
language plpgsql set search_path = public as $$
begin
  if (to_jsonb(new) - 'updated_at' - 'published_at' - 'meta_title' - 'meta_description')
     is distinct from
     (to_jsonb(old) - 'updated_at' - 'published_at' - 'meta_title' - 'meta_description') then
    new.updated_at := now();
  end if;
  return new;
end $$;

-- Copy the meta tags that were in lib/guide-meta.ts onto their guides, so the admin shows them.
update guides g
set meta_title = v.meta_title, meta_description = v.meta_description
from (values
  ('google-maps-marketing',
   'Google Maps marketing guide: Ranking and optimisation tips',
   'Practical Google Maps marketing tips to get your business into the map pack, from Business Profile set-up and categories to reviews, photos and posts.'),
  ('reddit-marketing',
   'Reddit marketing guide: Strategy and community tips',
   'Practical Reddit marketing tips to find the right subreddits, join conversations without getting downvoted and win search visibility from Reddit threads.'),
  ('technical-seo',
   'Technical SEO guide: Search strategy and optimisation tips',
   'Practical technical SEO tips to fix crawling, indexing and site speed issues, from robots.txt and sitemaps to Core Web Vitals and schema markup.'),
  ('aio',
   'AIO and GEO guide: AI search strategy and optimisation tips',
   'Practical AIO and GEO tips to get your brand cited by ChatGPT, Gemini, Perplexity and Google AI Overviews, with content structure and entity advice.'),
  ('airbnb-listing-optimisation-guide',
   'Airbnb listing guide: Search strategy and optimisation tips',
   'Practical Airbnb listing optimisation tips to rank higher in Airbnb search and win more bookings, covering photos, titles, pricing and guest reviews.'),
  ('youtube-search-optimisation',
   'YouTube SEO guide: Search strategy and optimisation tips',
   'Practical YouTube search optimisation tips to get your videos found, covering keyword research, titles, descriptions, chapters and thumbnails.'),
  ('x-optimisation',
   'X optimisation guide: Growth strategy and profile tips',
   'Practical X optimisation tips to grow your reach and following, from a sharper profile and pinned post to content pillars and an engagement routine.'),
  ('tiktok-search-optimisation',
   'TikTok SEO guide: Search strategy and optimisation tips',
   'Practical TikTok search optimisation tips to get your videos found when people search, with advice on keywords, captions, on-screen text and profiles.'),
  ('instagram-optimisation',
   'Instagram guide: Search strategy and optimisation tips',
   'Practical Instagram optimisation tips to grow your reach, covering profile set-up, keyword-rich captions, hashtags, Reels and community engagement.'),
  ('amazon-listing-optimisation',
   'Amazon listing guide: Search strategy and optimisation tips',
   'Practical Amazon listing optimisation tips to rank higher and sell more, covering keyword research, titles, bullet points, images and A+ content.'),
  ('local-seo',
   'Local SEO guide: Search strategy and optimisation tips',
   'Practical local SEO tips to rank higher in your area, covering your Google Business Profile, citations, reviews and location pages that convert.'),
  ('ecommerce-seo',
   'Ecommerce SEO guide: Search strategy and optimisation tips',
   'Practical ecommerce SEO tips to grow organic sales, covering site structure, category and product pages, product schema and internal linking.'),
  ('digital-marketing-for-plumbers',
   'Digital marketing for plumbers: SEO and lead generation tips',
   'Practical digital marketing tips for plumbers to win more local jobs, covering Google Maps, reviews, SEO, AI search, paid ads and trade directories.'),
  ('digital-marketing-services-seo-for-electricians',
   'Digital marketing for electricians: SEO and marketing tips',
   'Practical digital marketing tips for electricians to win more local jobs, covering your website, reviews, Google Maps, AI search, ads and directories.'),
  ('restaurant-digital-marketing-services-seo',
   'Restaurant marketing guide: SEO and growth strategy tips',
   'Practical restaurant marketing tips to fill more tables, covering Google Maps, delivery apps, TikTok, Instagram, reviews, SEO and AI search.')
) as v(slug, meta_title, meta_description)
where g.site = 'badgeralerts' and g.slug = v.slug and g.meta_title is null and g.meta_description is null;
