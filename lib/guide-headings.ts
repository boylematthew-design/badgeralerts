// Hand-written H3 headings for each blog guide (/blog/[slug]), keyed by the guide's slug.
// `guide` heads the tips (above the table of contents).
// Guides without an entry fall back to getGuideHeadings' generic wording.

export interface GuideHeadings {
  guide: string;
}

const GUIDE_HEADINGS: Record<string, GuideHeadings> = {
  "google-business-profile-maps-marketing": {
    guide: "The complete guide to Google Maps marketing",
  },
  "reddit-marketing": {
    guide: "A guide to Reddit marketing that doesn't get downvoted",
  },
  "technical-seo": {
    guide: "A practical guide to technical SEO, tip by tip",
  },
  aio: {
    guide: "A guide to AIO and GEO optimisation for AI search",
  },
  "airbnb-listing-optimisation-guide": {
    guide: "A guide to optimising your Airbnb listing for more bookings",
  },
  "youtube-search-optimisation": {
    guide: "A guide to ranking higher in YouTube search",
  },
  "x-optimisation": {
    guide: "A guide to growing your reach with X optimisation",
  },
  "tiktok-search-optimisation": {
    guide: "A guide to getting found in TikTok search",
  },
  "instagram-optimisation": {
    guide: "A guide to Instagram optimisation that grows your reach",
  },
  "amazon-listing-optimisation": {
    guide: "A guide to Amazon listing optimisation that lifts sales",
  },
  "local-seo": {
    guide: "A practical guide to local SEO for your business",
  },
  "ecommerce-seo": {
    guide: "A guide to ecommerce SEO that drives more sales",
  },
  "digital-marketing-for-plumbers": {
    guide: "A practical guide to digital marketing and SEO for plumbers",
  },
  "digital-marketing-services-seo-for-electricians": {
    guide: "A practical guide to digital marketing and SEO for electricians",
  },
  "restaurant-digital-marketing-services-seo": {
    guide: "A practical guide to restaurant digital marketing and SEO",
  },
  "jewellery-digital-marketing-services-seo": {
    guide: "A practical guide to jewellery digital marketing and SEO",
  },
};

export function getGuideHeadings(slug: string, topicName: string): GuideHeadings {
  return (
    GUIDE_HEADINGS[slug] ?? {
      guide: `A practical guide to ${topicName}`,
    }
  );
}
