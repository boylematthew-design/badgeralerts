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
  alt: "Compounding Wins logo: digital marketing consulting, guides & tools.",
};

// Matthew's photo, used on the homepage & service pages.
export const MATTHEW_SHARE_IMAGE: ShareImage = {
  url: "/matthew-boyle-featured.jpg",
  width: 1200,
  height: 630,
  alt: "Matthew Boyle, digital marketing consultant at Compounding Wins.",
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
};

export function getGuideShareImage(guideId: string): ShareImage | undefined {
  return GUIDE_SHARE_IMAGES[guideId];
}
