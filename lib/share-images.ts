// Social share images (og:image / twitter:image). These are also the pictures
// Google may show as a page's thumbnail in search results & AI Overviews.
//
// Next.js replaces a page's whole openGraph object rather than merging it with
// the layout's, so pages that set their own image use shareMeta() to keep the
// site name, type & locale too.

const SITE_OG = { siteName: "Compounding Wins", type: "website", locale: "en_GB" } as const;

export type ShareImage = { url: string; width: number; height: number; alt: string };

// The site-wide default: the Compounding Wins logo card.
export const DEFAULT_SHARE_IMAGE: ShareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Compounding Wins logo: digital marketing consulting, guides & tools from Matthew Boyle in London.",
};

// Matthew's photo, used on the /services & /case-studies lists, & any service page without its own image.
export const MATTHEW_SHARE_IMAGE: ShareImage = {
  url: "/matthew-boyle-featured.jpg",
  width: 1200,
  height: 630,
  alt: "Matthew Boyle, digital marketing consultant at Compounding Wins.",
};

export const HOMEPAGE_SHARE_IMAGE: ShareImage = {
  url: "/homepage-featured.jpg",
  width: 1200,
  height: 1200,
  alt: "Grow your business with marketing that works – Compounding Wins",
};

export function shareMeta(image: ShareImage) {
  return {
    openGraph: { ...SITE_OG, images: [image] },
    twitter: { card: "summary_large_image" as const, images: [image] },
  };
}

// A guide's own share image, replacing the logo card on that guide. Keyed by the guide's ID
// (the <id> in /admin/blog/<id>/edit) with its slug as a comment, so renaming the slug can't
// disconnect it. Save the image in /public/guide-images/ (1200x630 or 1200x1200).
const GUIDE_SHARE_IMAGES: Record<string, ShareImage> = {
  "3a088945-3c0d-4765-946e-12528d628d33": { // google-business-profile-maps-marketing
    url: "/guide-images/google-business-profile-maps-marketing.jpg",
    width: 1200,
    height: 1200,
    alt: "Matthew Boyle of Compounding Wins: grow your Google Business Profile.",
  },
  "5244e96f-78a9-481d-bd7c-9f6f817cc365": { // reddit-marketing
    url: "/guide-images/reddit-marketing.jpg",
    width: 1200,
    height: 1200,
    alt: "Matthew Boyle of Compounding Wins: grow your Reddit marketing.",
  },
  "4eb92d33-1634-42f1-980a-70bded6bdb7d": { // ecommerce-seo
    url: "/guide-images/ecommerce-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Matthew Boyle of Compounding Wins: grow your ecommerce with SEO.",
  },
  "f6ebcaf1-27f3-43e8-b5e8-87d2ecaea9d2": { // aio
    url: "/guide-images/aio.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your AI search visibility – Compounding Wins",
  },
  "a1b3ec2b-366f-4b20-97ab-8ae9a7b91272": { // airbnb-listing-optimisation-guide
    url: "/guide-images/airbnb-listing-optimisation-guide.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your Airbnb bookings – Compounding Wins",
  },
  "bebe2d64-4c8c-4c29-b922-052706cc8320": { // amazon-listing-optimisation
    url: "/guide-images/amazon-listing-optimisation.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your Amazon sales – Compounding Wins",
  },
  "15a943c3-0141-48c6-9dcd-c6ba0bd1cd6e": { // digital-marketing-for-plumbers
    url: "/guide-images/digital-marketing-for-plumbers.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your plumbing business – Compounding Wins",
  },
  "6974d045-d25a-4f6d-b501-562a07b01ee9": { // digital-marketing-services-seo-for-electricians
    url: "/guide-images/digital-marketing-services-seo-for-electricians.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your electrical business – Compounding Wins",
  },
  "fd1412cf-5178-446d-8e4c-7adb6f3b52a8": { // digital-marketing-services-seo-tradespeople
    url: "/guide-images/digital-marketing-services-seo-tradespeople.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your trades business – Compounding Wins",
  },
  "63d1a860-fddb-4b37-806e-1548a3896403": { // fixing-traffic-decline
    url: "/guide-images/fixing-traffic-decline.jpg",
    width: 1200,
    height: 1200,
    alt: "Fix your organic traffic decline – Compounding Wins",
  },
  "51cbba40-02dd-44f6-af14-152712ec733a": { // international-seo
    url: "/guide-images/international-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your international SEO – Compounding Wins",
  },
  "7abf7716-4c66-457a-8d5d-51e61e99f7bf": { // jewellery-digital-marketing-services-seo
    url: "/guide-images/jewellery-digital-marketing-services-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your jewellery brand – Compounding Wins",
  },
  "61a11591-c634-4041-96d4-71b3f5b7c346": { // local-seo
    url: "/guide-images/local-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your local business with SEO – Compounding Wins",
  },
  "830d96bb-352c-4683-9736-096c18c209ea": { // optimising-ecommerce-product-feed
    url: "/guide-images/optimising-ecommerce-product-feed.jpg",
    width: 1200,
    height: 1200,
    alt: "Improve your ecommerce product feed – Compounding Wins",
  },
  "f731d425-9bbe-4aef-803b-cd2296948ade": { // restaurant-digital-marketing-services-seo
    url: "/guide-images/restaurant-digital-marketing-services-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your restaurant bookings – Compounding Wins",
  },
  "240f7131-e9fa-4ad8-9eee-352e54379bb2": { // reversing-manual-penalty
    url: "/guide-images/reversing-manual-penalty.jpg",
    width: 1200,
    height: 1200,
    alt: "Reverse a Google manual penalty – Compounding Wins",
  },
  "fca50290-39e8-4efb-9d5c-8ca99f54008b": { // site-migration
    url: "/guide-images/site-migration.jpg",
    width: 1200,
    height: 1200,
    alt: "Plan your SEO site migration – Compounding Wins",
  },
  "5ed8819d-a2c4-48dd-950a-dc921be4ffd8": { // technical-seo
    url: "/guide-images/technical-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Improve your technical SEO – Compounding Wins",
  },
  "61151c53-700a-446d-9bb4-b341e75e81ed": { // tiktok-search-optimisation
    url: "/guide-images/tiktok-search-optimisation.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your TikTok search views – Compounding Wins",
  },
  "9c3d7c19-ae27-45bd-b6cb-b3b02d2fc79c": { // youtube-search-optimisation
    url: "/guide-images/youtube-search-optimisation.jpg",
    width: 1200,
    height: 1200,
    alt: "Grow your YouTube search views – Compounding Wins",
  },
};

export function getGuideShareImage(guideId: string): ShareImage | undefined {
  return GUIDE_SHARE_IMAGES[guideId];
}

// The same for service pages, keyed by the page's ID in /admin/services. Save images in
// /public/service-images/. A page that isn't listed uses Matthew's photo.
const SERVICE_SHARE_IMAGES: Record<string, ShareImage> = {
  "6a1201ea-c7e1-474c-aa4a-734b0c283b64": { // aio
    url: "/service-images/aio.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire an AI search consultant – Compounding Wins",
  },
  "31837abf-09aa-44e4-8294-22d2706badda": { // airbnb-listing-optimisation-guide
    url: "/service-images/airbnb-listing-optimisation-guide.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire an Airbnb listing consultant – Compounding Wins",
  },
  "44eb54ab-72df-40c0-853e-0de36b77f2ba": { // amazon-listing-optimisation
    url: "/service-images/amazon-listing-optimisation.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire an Amazon listing consultant – Compounding Wins",
  },
  "927307e1-3b20-4853-8f22-fc0349652ea5": { // digital-marketing-services-seo-tradespeople
    url: "/service-images/digital-marketing-services-seo-tradespeople.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a trades SEO consultant – Compounding Wins",
  },
  "9733247d-f6a9-4015-b316-68996ec56421": { // ecommerce-seo
    url: "/service-images/ecommerce-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire an ecommerce SEO consultant – Compounding Wins",
  },
  "5c828fad-eb80-4757-92a7-f7fbda70b5c8": { // fixing-traffic-decline
    url: "/service-images/fixing-traffic-decline.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a traffic recovery consultant – Compounding Wins",
  },
  "513ca7ed-33ee-4bc8-8ae6-928c69bac072": { // google-business-profile-maps-marketing
    url: "/service-images/google-business-profile-maps-marketing.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a Google Business Profile consultant – Compounding Wins",
  },
  "5a3eee0a-ba3f-4252-91db-2db0e78274e3": { // international-seo
    url: "/service-images/international-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire an international SEO consultant – Compounding Wins",
  },
  "0960e78a-864d-42c0-9820-faccaa303bce": { // local-seo
    url: "/service-images/local-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a local SEO consultant – Compounding Wins",
  },
  "a8ad2ae1-3b17-448f-abc8-7036c9fc02ca": { // reddit-marketing
    url: "/service-images/reddit-marketing.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a Reddit marketing consultant – Compounding Wins",
  },
  "d705429a-0907-40b3-976b-bdafe2eb76bc": { // reversing-manual-penalty
    url: "/service-images/reversing-manual-penalty.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a Google penalty consultant – Compounding Wins",
  },
  "8c061261-9737-464f-bba4-00e5856b5f18": { // site-migration
    url: "/service-images/site-migration.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a site migration consultant – Compounding Wins",
  },
  "f04d685b-2761-4287-ae4f-0943b3c1cf61": { // technical-seo
    url: "/service-images/technical-seo.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a technical SEO consultant – Compounding Wins",
  },
  "c2a68d63-14df-4248-960d-371d990bbd7d": { // tiktok-search-optimisation
    url: "/service-images/tiktok-search-optimisation.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a TikTok SEO consultant – Compounding Wins",
  },
  "e32d96a1-ecde-4255-bed8-58e988c043e6": { // youtube-search-optimisation
    url: "/service-images/youtube-search-optimisation.jpg",
    width: 1200,
    height: 1200,
    alt: "Hire a YouTube SEO consultant – Compounding Wins",
  },
};

export function getServiceShareImage(servicePageId: string): ShareImage {
  return SERVICE_SHARE_IMAGES[servicePageId] ?? MATTHEW_SHARE_IMAGE;
}
