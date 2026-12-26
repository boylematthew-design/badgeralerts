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
