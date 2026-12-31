import localFont from "next/font/local";

// Public site fonts, self-hosted (licences sit next to the files in app/fonts). Admin, dashboard
// & login pages don't import this file, so they keep Sora from app/layout.tsx.
const heading = localFont({
  src: [
    { path: "../../app/fonts/barlow-condensed-600.woff2", weight: "600" },
    { path: "../../app/fonts/barlow-condensed-700.woff2", weight: "700" },
  ],
  variable: "--font-site-heading",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
});

const body = localFont({
  src: "../../app/fonts/source-sans-3.woff2",
  weight: "200 900",
  variable: "--font-site-body",
  fallback: ["Arial", "sans-serif"],
});

// Put this on the outermost element of anything in the public design. "site" switches on the
// styles in app/site.css; without it, nothing in that file applies.
export const siteClass = `site ${heading.variable} ${body.variable}`;
