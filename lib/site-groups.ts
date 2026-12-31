// How guides & services are grouped, with the short names used in the header menus, the homepage &
// the index pages. Edit a name, group or order here & it changes everywhere.
//
// Addresses & tip counts come from the database, and anything unpublished is left out
// automatically, so a menu can never link to a draft. A slug renamed in the admin must be renamed
// here too.

export interface GroupItem {
  slug: string;
  name: string;
  blurb?: string;
  inMenu?: boolean; // false = left out of the header menu, still on the index page
}

export interface Group {
  heading: string;
  items: GroupItem[];
}

export const GUIDE_GROUPS: Group[] = [
  {
    heading: "Search & AI",
    items: [
      { slug: "fixing-traffic-decline", name: "Fixing an organic traffic decline" },
      { slug: "aio", name: "AIO & GEO guide" },
      { slug: "technical-seo", name: "Technical SEO guide" },
      { slug: "site-migration", name: "Conducting a site migration" },
      { slug: "international-seo", name: "International SEO" },
      { slug: "reversing-manual-penalty", name: "Reversing a manual Google penalty", inMenu: false },
    ],
  },
  {
    heading: "Local SEO",
    items: [
      { slug: "local-seo", name: "Local SEO guide" },
      { slug: "restaurant-digital-marketing-services-seo", name: "Restaurant marketing & SEO" },
      { slug: "digital-marketing-for-plumbers", name: "Marketing ideas for plumbers" },
      { slug: "digital-marketing-services-seo-for-electricians", name: "Electrician marketing & SEO" },
      { slug: "google-business-profile-maps-marketing", name: "Google Business Profile & map packs" },
      { slug: "digital-marketing-services-seo-tradespeople", name: "Tradespeople SEO", inMenu: false },
    ],
  },
  {
    heading: "Ecommerce",
    items: [
      { slug: "ecommerce-seo", name: "Ecommerce SEO guide" },
      { slug: "jewellery-digital-marketing-services-seo", name: "How to grow a jewellery brand" },
      { slug: "amazon-listing-optimisation", name: "Amazon listing optimisation" },
      { slug: "optimising-ecommerce-product-feed", name: "Optimising a product feed" },
    ],
  },
  {
    heading: "Social & listings",
    items: [
      { slug: "reddit-marketing", name: "Reddit marketing" },
      { slug: "tiktok-search-optimisation", name: "TikTok search optimisation" },
      { slug: "airbnb-listing-optimisation-guide", name: "Airbnb listing optimisation" },
      { slug: "youtube-search-optimisation", name: "YouTube search optimisation" },
    ],
  },
];

// The homepage Guides section: one guide with a description, then a short list.
export const HOMEPAGE_FEATURED_GUIDE = {
  slug: "google-business-profile-maps-marketing",
  // Follows the live tip count, e.g. "34 tips for ranking higher...".
  blurb:
    "for ranking higher on Google Maps: filling out your listing, getting reviews, restaurant extras & what to do about spammy competitors. Includes a 13-minute video.",
  linkLabel: "Read the Google Business Profile guide",
};

export const HOMEPAGE_GUIDES = [
  "fixing-traffic-decline",
  "aio",
  "site-migration",
  "ecommerce-seo",
  "reversing-manual-penalty",
  "reddit-marketing",
];

export const SERVICE_GROUPS: Group[] = [
  {
    heading: "Local",
    items: [
      { slug: "local-seo", name: "Local SEO", blurb: "Be found on Google, map apps & AI tools" },
      { slug: "google-business-profile-maps-marketing", name: "Google Business Profile marketing", blurb: "Get into the map pack" },
      { slug: "digital-marketing-services-seo-tradespeople", name: "Tradespeople SEO", blurb: "More enquiries from people nearby" },
      { slug: "airbnb-listing-optimisation-guide", name: "Airbnb listing optimisation", blurb: "More bookings & better reviews" },
    ],
  },
  {
    heading: "Ecommerce",
    items: [
      { slug: "ecommerce-seo", name: "Ecommerce SEO", blurb: "Sell through Google, Shopping & AI search" },
      { slug: "amazon-listing-optimisation", name: "Amazon listing optimisation", blurb: "Titles, images, tests & ads" },
      { slug: "international-seo", name: "International SEO", blurb: "Sell abroad, with hreflang done properly" },
    ],
  },
  {
    heading: "Problems & technical",
    items: [
      { slug: "fixing-traffic-decline", name: "Traffic decline", blurb: "Find out why visits fell, & fix it" },
      { slug: "reversing-manual-penalty", name: "Manual penalty", blurb: "Get a Google manual action lifted" },
      { slug: "site-migration", name: "Site migration", blurb: "Move domain, platform or design safely" },
      { slug: "technical-seo", name: "Technical SEO", blurb: "Crawling, rendering, speed & structure" },
    ],
  },
  {
    heading: "AI & social search",
    items: [
      { slug: "aio", name: "AIO & GEO", blurb: "Be recommended by ChatGPT, Gemini & Claude" },
      { slug: "youtube-search-optimisation", name: "YouTube SEO", blurb: "Get videos found on YouTube & Google" },
      { slug: "tiktok-search-optimisation", name: "TikTok SEO", blurb: "Get found in TikTok search" },
      { slug: "reddit-marketing", name: "Reddit marketing", blurb: "Research, communities & Reddit Ads" },
    ],
  },
];
