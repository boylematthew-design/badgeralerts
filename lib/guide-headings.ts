// Hand-written H3 headings for each blog guide (/blog/[slug]), keyed by the guide's ID (guides.id, the
// <id> in /admin/blog/<id>/edit) with its slug as a comment. The ID never changes, so renaming a guide's slug in
// the admin can't disconnect its heading.
// `guide` heads the tips (above the table of contents).
// Guides without an entry fall back to getGuideHeadings' generic wording.

export interface GuideHeadings {
  guide: string;
}

const GUIDE_HEADINGS: Record<string, GuideHeadings> = {
  "3a088945-3c0d-4765-946e-12528d628d33": { // google-business-profile-maps-marketing
    guide: "The complete guide to Google Maps marketing",
  },
  "5244e96f-78a9-481d-bd7c-9f6f817cc365": { // reddit-marketing
    guide: "A guide to Reddit marketing that doesn't get downvoted",
  },
  "5ed8819d-a2c4-48dd-950a-dc921be4ffd8": { // technical-seo
    guide: "A practical guide to technical SEO, tip by tip",
  },
  "f6ebcaf1-27f3-43e8-b5e8-87d2ecaea9d2": { // aio
    guide: "A guide to AIO and GEO optimisation for AI search",
  },
  "a1b3ec2b-366f-4b20-97ab-8ae9a7b91272": { // airbnb-listing-optimisation-guide
    guide: "A guide to optimising your Airbnb listing for more bookings",
  },
  "9c3d7c19-ae27-45bd-b6cb-b3b02d2fc79c": { // youtube-search-optimisation
    guide: "A guide to ranking higher in YouTube search",
  },
  "f825dc5c-7077-4e37-80c8-bd4a340a9ebd": { // x-optimisation
    guide: "A guide to growing your reach with X optimisation",
  },
  "61151c53-700a-446d-9bb4-b341e75e81ed": { // tiktok-search-optimisation
    guide: "A guide to getting found in TikTok search",
  },
  "0d0566d4-f1b9-4685-bdc8-3db6d54fde78": { // instagram-optimisation
    guide: "A guide to Instagram optimisation that grows your reach",
  },
  "bebe2d64-4c8c-4c29-b922-052706cc8320": { // amazon-listing-optimisation
    guide: "A guide to Amazon listing optimisation that lifts sales",
  },
  "61a11591-c634-4041-96d4-71b3f5b7c346": { // local-seo
    guide: "A practical guide to local SEO for your business",
  },
  "4eb92d33-1634-42f1-980a-70bded6bdb7d": { // ecommerce-seo
    guide: "A guide to ecommerce SEO that drives more sales",
  },
  "15a943c3-0141-48c6-9dcd-c6ba0bd1cd6e": { // digital-marketing-for-plumbers
    guide: "A practical guide to digital marketing and SEO for plumbers",
  },
  "6974d045-d25a-4f6d-b501-562a07b01ee9": { // digital-marketing-services-seo-for-electricians
    guide: "A practical guide to digital marketing and SEO for electricians",
  },
  "f731d425-9bbe-4aef-803b-cd2296948ade": { // restaurant-digital-marketing-services-seo
    guide: "A practical guide to restaurant digital marketing and SEO",
  },
  "7abf7716-4c66-457a-8d5d-51e61e99f7bf": { // jewellery-digital-marketing-services-seo
    guide: "A practical guide to jewellery digital marketing and SEO",
  },
};

export function getGuideHeadings(guideId: string, topicName: string): GuideHeadings {
  return (
    GUIDE_HEADINGS[guideId] ?? {
      guide: `A practical guide to ${topicName}`,
    }
  );
}
