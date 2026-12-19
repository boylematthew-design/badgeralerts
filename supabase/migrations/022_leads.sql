-- Leads: Reddit posts from people with real SEO problems, shown in /admin/leads.
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query)
--
-- F5Bot emails us matching Reddit posts, Resend passes each email to /api/leads/inbound, and the
-- posts are scored & stored here for Matthew to review.
--
-- Security:
-- - RLS is on for all three tables with NO policies, so nobody can read or write them through the
--   public API, signed in or not. Only the service role key can, and the site only uses it after
--   checking the user is an admin or the email delivery is signed by Resend.
-- - Check constraints cap every text field, because the content comes from strangers on the internet.

create table if not exists leads (
  id bigint generated always as identity primary key,
  external_id text not null unique check (char_length(external_id) <= 120), -- stops the same post appearing twice
  url text not null check (url ~ '^https://' and char_length(url) <= 2000),
  title text not null check (char_length(title) <= 400),
  body text not null default '' check (char_length(body) <= 5000),
  subreddit text check (subreddit ~ '^[a-z0-9_]{1,50}$'),
  author text check (char_length(author) <= 60),
  keyword text check (char_length(keyword) <= 200),          -- the F5Bot keyword that matched
  keyword_score int not null default 0 check (keyword_score between 0 and 100),
  ai_score int check (ai_score between 0 and 100),
  category text check (char_length(category) <= 40),
  reason text check (char_length(reason) <= 400),
  status text not null default 'new'
    check (status in ('new', 'useful', 'commented', 'not_helpful', 'filtered', 'skipped')),
  note text check (char_length(note) <= 500),
  seen boolean not null default false,
  found_at timestamptz not null default now(),
  rated_at timestamptz
);

create index if not exists leads_status_found_idx on leads (status, found_at desc);
create index if not exists leads_subreddit_idx on leads (subreddit);

create table if not exists lead_subreddits (
  name text primary key check (name ~ '^[a-z0-9_]{1,50}$'),
  status text not null default 'unknown'
    check (status in ('unknown', 'allowed', 'blocked', 'muted')), -- muted = automatic, blocked = set by hand
  updated_at timestamptz not null default now()
);

-- One row per alert email, so the dashboard can show whether emails are arriving & being read.
create table if not exists lead_deliveries (
  email_id text primary key check (char_length(email_id) <= 100),
  received_at timestamptz not null default now(),
  posts_found int not null default 0,
  new_leads int not null default 0,
  problem text check (char_length(problem) <= 300)
);

alter table leads enable row level security;
alter table lead_subreddits enable row level security;
alter table lead_deliveries enable row level security;

revoke all on leads, lead_subreddits, lead_deliveries from anon, authenticated;
grant all on leads, lead_subreddits, lead_deliveries to service_role;
