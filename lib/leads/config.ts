// Everything you're likely to want to tweak for /admin/leads lives in this file.
// Phrases are matched case-insensitively against the post title & body.

export type Category =
  | "traffic_drop"
  | "manual_action"
  | "indexing"
  | "migration"
  | "ai_search"
  | "local_gbp"
  | "hack_spam"
  | "ecommerce_feed"
  | "agency_regret";

export const CATEGORY_LABELS: Record<Category, string> = {
  traffic_drop: "Traffic drop",
  manual_action: "Manual action / penalty",
  indexing: "Indexing",
  migration: "Migration / redesign",
  ai_search: "AI search",
  local_gbp: "Google Business Profile",
  hack_spam: "Hack / spam",
  ecommerce_feed: "Merchant Center / Shopping",
  agency_regret: "Agency regret",
};

// Problem phrases. Weight = how strongly the phrase signals a real problem post.
export const PROBLEM_PHRASES: { phrase: RegExp; weight: number; category: Category }[] = [
  // Traffic drops and updates
  { phrase: /traffic (has )?(dropped|tanked|crashed|plummeted|fell|died|disappeared)/i, weight: 30, category: "traffic_drop" },
  { phrase: /(lost|losing) (\d+ ?%|half|most|all) (of )?(my |our )?(organic )?(traffic|rankings|clicks)/i, weight: 30, category: "traffic_drop" },
  { phrase: /(hit|hurt|smashed|destroyed) by (the |google'?s? )?(core|helpful content|spam|march|june|august|november|december)? ?(algorithm )?update/i, weight: 30, category: "traffic_drop" },
  { phrase: /rankings? (dropped|tanked|crashed|disappeared|fell)/i, weight: 25, category: "traffic_drop" },
  { phrase: /(clicks|impressions) (dropped|fell|down|crashed)/i, weight: 20, category: "traffic_drop" },
  { phrase: /(is|was) my site (penali[sz]ed|sandboxed|hit)/i, weight: 25, category: "traffic_drop" },
  { phrase: /organic traffic (down|drop)/i, weight: 25, category: "traffic_drop" },

  // Manual actions and penalties
  { phrase: /manual (action|penalty)/i, weight: 40, category: "manual_action" },
  { phrase: /unnatural (links|linking)/i, weight: 35, category: "manual_action" },
  { phrase: /site reputation abuse/i, weight: 35, category: "manual_action" },
  { phrase: /pure spam/i, weight: 35, category: "manual_action" },
  { phrase: /reconsideration request/i, weight: 35, category: "manual_action" },

  // Indexing
  { phrase: /currently not indexed/i, weight: 30, category: "indexing" },
  { phrase: /crawled.{0,3}currently not indexed/i, weight: 30, category: "indexing" },
  { phrase: /discovered.{0,3}currently not indexed/i, weight: 30, category: "indexing" },
  { phrase: /(pages?|site|posts?) (not|isn'?t|aren'?t) (being )?indexed/i, weight: 25, category: "indexing" },
  { phrase: /de-?indexed/i, weight: 35, category: "indexing" },
  { phrase: /(site|website) (disappeared|vanished|gone) from google/i, weight: 35, category: "indexing" },
  { phrase: /accidentally (set )?no-?index/i, weight: 30, category: "indexing" },

  // Migrations and redesigns
  { phrase: /(after|since) (the |our |my )?(redesign|migration|relaunch|new website|moving to shopify|switching to shopify|domain change|changing domain)/i, weight: 30, category: "migration" },
  { phrase: /(migrat\w+|moved|switched) (to|from) (shopify|wordpress|wix|squarespace|webflow).{0,60}(traffic|rank)/i, weight: 30, category: "migration" },
  { phrase: /new (website|site) (killed|ruined|destroyed|tanked)/i, weight: 30, category: "migration" },

  // AI search
  { phrase: /ai overviews? (killed|stole|took|destroyed|hurt|tanked)/i, weight: 25, category: "ai_search" },
  { phrase: /impressions (up|rising|increased).{0,40}clicks (down|dropped|falling)/i, weight: 25, category: "ai_search" },
  { phrase: /(chatgpt|perplexity|gemini|ai mode).{0,60}(recommends?|mentions?|shows?) (my )?competitor/i, weight: 25, category: "ai_search" },
  { phrase: /(not|never) (showing|appearing|mentioned) in (chatgpt|ai overviews?|perplexity|gemini|ai mode)/i, weight: 20, category: "ai_search" },

  // Local and Google Business Profile
  { phrase: /(google business profile|gbp|google my business|gmb|business profile|listing) (was |got |has been |been )?suspended/i, weight: 40, category: "local_gbp" },
  { phrase: /suspended.{0,30}(google business profile|gbp|google my business|gmb|google listing)/i, weight: 40, category: "local_gbp" },
  { phrase: /(dropped|disappeared|fell|gone) (out of|from) (the )?(map pack|local pack|google maps|3-?pack)/i, weight: 35, category: "local_gbp" },
  { phrase: /(google )?reviews? (disappeared|vanished|removed|deleted|missing)/i, weight: 30, category: "local_gbp" },
  { phrase: /verification (video )?(rejected|failed|denied)/i, weight: 30, category: "local_gbp" },
  { phrase: /(fake|spam) reviews?.{0,40}(competitor|google)/i, weight: 25, category: "local_gbp" },
  { phrase: /(not|isn'?t) showing (up )?(on|in) google maps/i, weight: 30, category: "local_gbp" },

  // Hacks and spam
  { phrase: /japanese (keyword )?hack/i, weight: 35, category: "hack_spam" },
  { phrase: /(site|website) (was |got )?hacked.{0,60}(google|search|spam pages)/i, weight: 30, category: "hack_spam" },
  { phrase: /negative seo/i, weight: 25, category: "hack_spam" },
  { phrase: /toxic (back)?links/i, weight: 15, category: "hack_spam" },

  // Merchant Center / Shopping
  { phrase: /merchant center.{0,30}(suspended|disapproved|misrepresentation)/i, weight: 35, category: "ecommerce_feed" },
  { phrase: /misrepresentation/i, weight: 25, category: "ecommerce_feed" },
  { phrase: /products? not showing (in|on) (google )?shopping/i, weight: 30, category: "ecommerce_feed" },

  // Agency regret
  { phrase: /(paid|paying|hired) (an |a |my )?seo (agency|company|guy|consultant|freelancer).{0,80}(no results|nothing|scam|ripped|worse|waste)/i, weight: 35, category: "agency_regret" },
  { phrase: /is my seo (guy|agency|company|person) (scamming|ripping|legit)/i, weight: 35, category: "agency_regret" },
  { phrase: /(agency|seo company) (bought|built) (bad|spammy|toxic) links/i, weight: 35, category: "agency_regret" },
];

// Weak supporting words that add a little score when a phrase already matched.
export const SUPPORT_WORDS: { word: RegExp; weight: number }[] = [
  { word: /\b(search console|gsc)\b/i, weight: 8 },
  { word: /\b(help|advice|what should i do|any ideas|desperate|panicking)\b/i, weight: 5 },
  { word: /\b\d{1,3} ?%/, weight: 5 },
  { word: /\b(overnight|suddenly|since last week|this week)\b/i, weight: 5 },
  { word: /\b(my|our) (business|shop|store|site|website|clinic|restaurant)\b/i, weight: 5 },
];

// Anything matching these is thrown away before any AI runs. These are the
// "looking for an SEO expert" style posts and other noise you don't want.
export const EXCLUDE_PATTERNS: RegExp[] = [
  /\[(for hire|hiring|task|offer)\]/i,
  /\b(we'?re|i'?m|am) hiring\b/i,
  /looking for (an? )?(seo|aeo|geo) (expert|specialist|agency|freelancer|consultant|guy|person)/i,
  /\b(recommend|need) (an? )?seo (agency|company|expert)\b/i,
  /\b(cheap|buy|selling) (back)?links\b/i,
  /\bguest post(s|ing)?\b/i,
  /\b(how (do i|to) (learn|get into|start) seo|seo course|seo certification|seo jobs?|seo career|internship)\b/i,
  /\brate my (site|website)\b/i,
  /\b(link exchange|backlink exchange)\b/i,
  /\b(i will|i'll) (do|provide|offer) (your )?seo\b/i,
];

// Subreddits always skipped (add any you never want).
export const SUBREDDIT_BLOCKLIST: string[] = ["forhire", "slavelabour", "hireaprogrammer", "jobs"];

export const SETTINGS = {
  // AI score (0-100) a post needs to reach "To review". Below this it goes to "Filtered out".
  minAiScore: 60,
  // The same threshold when there's no AI score. Lower, because one strong phrase scores about 30.
  minKeywordScore: 30,
  // Hard cap on AI calls per email, so a busy day can't run up a bill.
  maxAiCallsPerEmail: 25,
  // Mute a subreddit after this many "Not helpful" ratings with no good ones.
  autoMuteAfterNotHelpful: 5,
};
